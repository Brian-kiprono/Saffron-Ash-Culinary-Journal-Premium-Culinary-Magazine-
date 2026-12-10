import 'dotenv/config';
import express, { type Request, type Response, type NextFunction } from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { z } from 'zod';
import { RECIPES } from './src/lib/data/recipes.ts';
import { ARTICLES } from './src/lib/data/articles.ts';
import { CHEF_PROFILES } from './src/lib/data/chefs.ts';
import { CUISINE_GUIDES } from './src/lib/data/cuisines.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const isProd = process.env.NODE_ENV === 'production' || process.argv.includes('--prod');
const PORT = Number(process.env.PORT || 3000);

const newsletterBodySchema = z.object({
  email: z.string().trim().email(),
  frequency: z.enum(['weekly-dispatch', 'weekend-baking', 'east-african-table']).default('weekly-dispatch'),
  consent: z.literal(true),
});

const contactBodySchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email(),
  topic: z.enum(['editorial-pitch', 'recipe-question', 'press-partnerships', 'corrections', 'general']),
  message: z.string().trim().min(20).max(3000),
});

// Simple per-IP in-memory rate limiter for form endpoints
const rateBucket = new Map<string, { count: number; resetAt: number }>();
function checkRateLimit(ip: string, limit = 15, windowMs = 60_000): boolean {
  const now = Date.now();
  const existing = rateBucket.get(ip);
  if (!existing || existing.resetAt < now) {
    rateBucket.set(ip, { count: 1, resetAt: now + windowMs });
    return true;
  }
  if (existing.count >= limit) {
    return false;
  }
  existing.count += 1;
  return true;
}

// Ephemeral in-memory duplicate check for local/demo mode
const localNewsletterEmails = new Set<string>();

async function startServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '64kb' }));

  // Practical security headers compatible with embedded previews and fonts
  app.use((_req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; script-src 'self' 'unsafe-inline' 'unsafe-eval'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com data:; img-src 'self' data: blob:; connect-src 'self' https://*.supabase.co;",
    );
    if (isProd) {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({
      ok: true,
      mode: process.env.RESEND_API_KEY ? 'configured' : 'local-first',
      timestamp: new Date().toISOString(),
    });
  });

  app.post('/api/newsletter', async (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({ ok: false, mode: 'local-demo', message: 'Too many requests. Please wait a minute and try again.' });
      return;
    }

    const parsed = newsletterBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        mode: 'local-demo',
        message: parsed.error.issues[0]?.message || 'Invalid newsletter request.',
      });
      return;
    }

    const normalizedEmail = parsed.data.email.toLowerCase();
    const resendApiKey = process.env.RESEND_API_KEY;

    if (!resendApiKey) {
      const duplicate = localNewsletterEmails.has(normalizedEmail);
      localNewsletterEmails.add(normalizedEmail);
      res.status(200).json({
        ok: true,
        mode: 'local-demo',
        duplicate,
        message: duplicate
          ? `Email ${normalizedEmail} is already recorded in this local demo session. Add RESEND_API_KEY on the server to enable live dispatch delivery.`
          : `Saved ${normalizedEmail} (${parsed.data.frequency}) in local demo mode. Configure RESEND_API_KEY on the server for live email delivery.`,
      });
      return;
    }

    try {
      const fromEmail = process.env.NEWSLETTER_FROM_EMAIL || 'editorial@saffronandash.example';
      const emailResp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [normalizedEmail],
          subject: 'Welcome to Saffron & Ash — Sunday Dispatch',
          text: `Thank you for subscribing to the ${parsed.data.frequency} edition of Saffron & Ash.`,
        }),
      });

      if (!emailResp.ok) {
        res.status(502).json({
          ok: false,
          mode: 'resend',
          message: 'Email service rejected the request. Please verify your Resend domain and API key.',
        });
        return;
      }

      res.status(200).json({
        ok: true,
        mode: 'resend',
        message: `Confirmation dispatched to ${normalizedEmail}.`,
      });
    } catch {
      res.status(502).json({
        ok: false,
        mode: 'resend',
        message: 'Could not reach the email delivery service. Please try again later.',
      });
    }
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (!checkRateLimit(clientIp)) {
      res.status(429).json({ ok: false, mode: 'local-demo', message: 'Too many requests. Please wait a minute and try again.' });
      return;
    }

    const parsed = contactBodySchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        ok: false,
        mode: 'local-demo',
        message: parsed.error.issues[0]?.message || 'Please complete all required fields.',
      });
      return;
    }

    const referenceId = `SA-${Date.now().toString(36).toUpperCase()}`;
    res.status(200).json({
      ok: true,
      mode: process.env.RESEND_API_KEY ? 'resend' : 'local-demo',
      referenceId,
      message:
        'Your note passed validation and was recorded by the local server endpoint. Connect an email provider in server.ts to forward messages to your editorial inbox.',
    });
  });

  // Dynamic robots.txt & sitemap.xml for SEO discoverability
  app.get('/robots.txt', (req: Request, res: Response) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    res.type('text/plain').send(
      `User-agent: *\nAllow: /\nDisallow: /editorial-studio\nSitemap: ${baseUrl}/sitemap.xml\n`,
    );
  });

  app.get('/sitemap.xml', (req: Request, res: Response) => {
    const baseUrl = process.env.APP_URL || `${req.protocol}://${req.get('host')}`;
    const staticPaths = [
      '/',
      '/recipes',
      '/categories',
      '/breakfast',
      '/lunch',
      '/dinner',
      '/desserts',
      '/baking',
      '/drinks',
      '/vegetarian',
      '/vegan',
      '/quick-meals',
      '/cuisines',
      '/techniques',
      '/ingredients',
      '/equipment',
      '/stories',
      '/chefs',
      '/photography',
      '/about',
      '/contact',
      '/newsletter',
      '/privacy',
      '/terms',
    ];
    const dynamicPaths = [
      ...RECIPES.filter((r) => r.status === 'published').map((r) => `/recipes/${r.slug}`),
      ...ARTICLES.filter((a) => a.status === 'published').map((a) => `/stories/${a.slug}`),
      ...CUISINE_GUIDES.map((c) => `/cuisines/${c.slug}`),
      ...CHEF_PROFILES.map((ch) => `/chefs/${ch.slug}`),
    ];

    const urls = [...staticPaths, ...dynamicPaths]
      .map((route) => `  <url><loc>${baseUrl}${route}</loc></url>`)
      .join('\n');

    res.type('application/xml').send(
      `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`,
    );
  });

  // Serve immutable timestamped editorial photographs directly with aggressive caching
  const imagesDir = isProd
    ? path.resolve(__dirname, 'dist', 'src', 'assets', 'images')
    : path.resolve(__dirname, 'src', 'assets', 'images');
  app.use(
    '/src/assets/images',
    express.static(imagesDir, {
      maxAge: isProd ? '365d' : '1d',
      immutable: true,
      etag: true,
    }),
  );

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir, { maxAge: '7d' }));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Saffron & Ash server running on http://localhost:${PORT} (${isProd ? 'production' : 'development'})`);
  });
}

void startServer();
