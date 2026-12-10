# Saffron & Ash

An independent digital culinary publication celebrating Kenyan and East African food traditions alongside global recipes, cooking technique guides, chef profiles, and photography essays.

---

## 1. Project Name & Overview

**Saffron & Ash** is a full-stack, local-first culinary magazine built with React 19, TypeScript, Tailwind CSS v4, and an Express server (`server.ts`). It is designed to run immediately in Visual Studio Code on Windows, macOS, or Linux without requiring database credentials, email API keys, or paid external services—while providing a clean repository and service layer ready for Supabase PostgreSQL, Supabase Auth, Supabase Storage, and Resend email delivery.

## 2. Brand & Design Concept

- **Editorial Voice**: Warm, documentary, craft-focused food journalism placing Kenyan coastal and highland kitchens (*samaki wa nazi*, *nyama choma*, *sukuma wiki*, *cardamom mandazi*, *pilau*, *githeri*) at the center of an international culinary dialogue alongside West African, Japanese, Levantine, Mediterranean, and Latin American traditions.
- **Visual System**: Archival warm alabaster paper (`#FAF9F6`), limestone structural surfaces (`#F1EFE9`), deep charcoal ink (`#161614`), and restrained forest ink (`#14532D`) accents paired with **Cormorant Garamond** editorial display typography, **Plus Jakarta Sans** body copy, and **JetBrains Mono** tabular numerals.
- **Imagery**: Original local photography assets stored in `src/assets/images/` paired with custom inline SVG archival botanical plates for secondary entries so no broken external stock URLs ever occur.

## 3. Main Features

- **Editorial Front Page**: Lead Swahili coast feature story, 3-tier magazine front-page hierarchy, Today's Inspiration, Seasonal Stories, interactive Popular Recipe tabs, Food Photography exhibition block, Nairobi Chef Spotlight, Cooking Guides, Regional Pantry Atlas, and Sunday Dispatch newsletter signup.
- **Recipe Discovery Engine (`/recipes`, `/search`, `/categories`, and dedicated category routes)**:
  - Debounced search across recipe titles, ingredients, cuisines, and categories
  - Multi-filter bar (category, cuisine, dietary tag, meal type, max time, difficulty, cooking method, season)
  - Sorting (editorial favorites, newest, quickest, alphabetical)
  - Full URL query parameter synchronization for shareable search states
- **Interactive Recipe Experience (`/recipes/:slug`)**:
  - Numeric serving size calculator with culinary fraction formatting
  - Metric / Imperial unit switch with context-safe handling for discrete whole spices and bunches
  - Ingredient preparation checklist and one-click export to the Shopping List
  - Distraction-free **Cooking Mode** with step-by-step navigation, scaled step ingredient reminders, saved step progress, and built-in Web Audio step timers
  - Print-friendly recipe sheet, native/clipboard Share menu, and Schema.org `Recipe` JSON-LD
- **Editorial Stories & Chef Profiles (`/stories`, `/stories/:slug`, `/photography`, `/chefs`, `/chefs/:slug`)**:
  - Distinct editorial layouts for essays, chef interviews, photo essays, and seasonal dispatches
  - Reading progress bar, drop caps, pull quotes, figure captions, and `Article` / `Person` JSON-LD
- **Cooking Guides (`/techniques`, `/ingredients`, `/equipment`)**: Searchable ingredient encyclopedia, foundational technique monographs, and unsponsored hardware guides.
- **Personal Reader Tools (`/saved`, `/shopping-list`, `/account`)**:
  - Local-first **Recipe Box** with collections (`Favorites`, `East African Table`, `Weeknight`, `Weekend Projects`)
  - **Shopping List** grouped by grocery aisle with unit-safe merging (never blindly summing incompatible units), quantity editing, custom item entry, copy-to-clipboard, and print support
  - Transparent Guest Mode with optional real **Supabase Auth** integration
- **Development-Only Editorial Studio (`/editorial-studio`)**: Local schema preview and recipe-draft JSON composer guarded against unauthenticated public publishing.

## 4. Technology Stack

- **Frontend**: React 19, TypeScript, React Router DOM v7, Tailwind CSS v4, Lucide React
- **Validation**: Zod
- **Backend Server**: Express (`server.ts`) with Vite dev middleware, rate-limited `/api/newsletter` and `/api/contact` endpoints, security headers, `/sitemap.xml`, and `/robots.txt`
- **Database & Auth Architecture**: `@supabase/supabase-js` client adapter + PostgreSQL SQL migrations & Row Level Security policies in `supabase/migrations/`
- **Testing**: Vitest

## 5. Architecture Overview

- **Centralized Content Layer (`src/lib/data/`)**: All recipes, articles, chef profiles, cuisine guides, techniques, ingredients, and equipment live in strongly typed modules—never scattered inside UI components.
- **Repository Pattern (`src/lib/repositories/editorialRepository.ts`)**: Decouples React pages from the underlying data source (`local-first` vs `supabase`).
- **Service Layer (`src/lib/services/`)**: Separates browser persistence (`storageService.ts`), authentication (`authService.ts`), and server API calls (`apiClient.ts`).

## 6. Complete Folder Structure

```text
.
├── .env.example
├── .gitignore
├── .prettierrc
├── LICENSE
├── README.md
├── index.html
├── metadata.json
├── netlify.toml
├── package.json
├── server.ts
├── tsconfig.json
├── vercel.json
├── vite.config.ts
├── supabase/
│   ├── migrations/
│   │   └── 001_initial_schema.sql
│   └── seed/
│       └── seed_overview.sql
├── tests/
│   └── editorial.test.ts
└── src/
    ├── App.tsx
    ├── index.css
    ├── main.tsx
    ├── assets/images/          # Original generated editorial photography
    ├── components/
    │   ├── chefs/              # ChefCard
    │   ├── editorial/          # StoryCard
    │   ├── forms/              # NewsletterForm
    │   ├── layout/             # MagazineHeader, MagazineFooter
    │   ├── recipes/            # RecipeCard, RecipeFilters, CookingModeModal
    │   └── shared/             # EditorialMedia, Breadcrumbs, EmptyState, ErrorBoundary, ShareMenu
    ├── context/                # ReaderContext (Recipe Box, Shopping List, units, auth state)
    ├── lib/
    │   ├── config/             # Centralized brand, navigation, categories, runtime flags
    │   ├── data/               # Recipes, articles, chefs, cuisines, guides
    │   ├── repositories/       # Editorial repository abstraction
    │   ├── seo/                # Document metadata hook & Schema.org JSON-LD builders
    │   ├── services/           # Local storage, Supabase Auth, API client
    │   ├── utils/              # Measurement scaling & recipe filter/sort engine
    │   └── validation/         # Zod schemas
    ├── pages/                  # All 32+ publication routes
    └── types/                  # TypeScript editorial interfaces
```

## 7. Prerequisites

- **Node.js**: v20.x or v22.x LTS recommended
- **npm**: v10+ (included with Node.js)
- **Visual Studio Code** (recommended extensions: *ESLint*, *Prettier*, *Tailwind CSS IntelliSense*)

## 8. Installation & VS Code Startup Instructions (Windows PowerShell)

1. Open the project folder in **Visual Studio Code** (`File -> Open Folder...`).
2. Open the integrated terminal (`Ctrl + \``) using **PowerShell** or Git Bash.
3. Install dependencies:
   ```powershell
   npm install
   ```
4. *(Optional)* Copy `.env.example` to `.env` if you plan to configure Supabase or Resend:
   ```powershell
   Copy-Item .env.example .env
   ```
5. Start the local development server:
   ```powershell
   npm run dev
   ```
6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 9. Environment Variables

See `.env.example` for all documented keys:

| Variable | Visibility | Required? | Purpose |
| --- | --- | --- | --- |
| `APP_URL` / `VITE_APP_URL` | Public | Optional | Canonical origin for `sitemap.xml` and `robots.txt` |
| `VITE_SUPABASE_URL` | Public (`VITE_`) | Optional | Supabase project URL for Auth & PostgreSQL |
| `VITE_SUPABASE_ANON_KEY` | Public (`VITE_`) | Optional | Supabase anonymous public client key (protected by RLS) |
| `SUPABASE_SERVICE_ROLE_KEY` | **Server-Only** | Optional | Privileged backend operations only — never prefix with `VITE_` |
| `RESEND_API_KEY` | **Server-Only** | Optional | Enables live newsletter dispatch emails via `/api/newsletter` |
| `NEWSLETTER_FROM_EMAIL` | Server-Only | Optional | Verified sender address when `RESEND_API_KEY` is configured |

## 10. Local-First / Demo Mode Explained

When Supabase and Resend variables are omitted:
- Editorial content loads directly from `src/lib/data/`.
- Saved recipes, collections, shopping lists, unit preferences, and cooking mode step progress persist in `localStorage`.
- `/account` operates transparently in **Local Guest Mode** (it never simulates fake authentication).
- `/api/newsletter` and `/api/contact` validate payloads with Zod on the Express server and return explicit `mode: "local-demo"` responses rather than pretending remote emails were sent.

## 11. Supabase Setup, Database Migrations & Auth

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** in your Supabase dashboard and execute:
   - `supabase/migrations/001_initial_schema.sql` (creates normalized tables, indexes, and Row Level Security policies)
   - `supabase/seed/seed_overview.sql` (seeds initial regional cuisines)
3. Enable **Email/Password Authentication** under *Authentication -> Providers* in Supabase.
4. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in `.env` (or your hosting provider dashboard).
5. **Security Rules**: Drafts (`status = 'draft'`) are never exposed to public queries via RLS. Private user tables (`saved_recipes`, `shopping_list_items`, `profiles`) restrict rows strictly to `auth.uid() = user_id`.

## 12. Newsletter & Email Integration

`server.ts` integrates with the **Resend** REST API when `RESEND_API_KEY` is configured in server environment variables. No email credentials are ever exposed in browser bundles.

## 13. Testing Instructions

Run TypeScript type checking and the Vitest unit test suite:

```powershell
npm run lint
npm test
```

## 14. Production Build & Local Production Preview

```powershell
npm run build
npm run start
```

This compiles the Vite production bundle into `dist/` and launches `server.ts` in production mode on port `3000`.

## 15. Deployment (Vercel & Netlify)

### Vercel
1. Push your repository to GitHub (verify `.env` is excluded by `.gitignore`).
2. Import the repository in [Vercel](https://vercel.com).
3. `vercel.json` is preconfigured (`npm run build`, output `dist`, security headers, SPA fallback).
4. Add optional environment variables (`VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `RESEND_API_KEY`) in the Vercel Project Settings dashboard.

### Netlify
1. Import the repository in [Netlify](https://netlify.com).
2. `netlify.toml` preconfigures build command `npm run build`, publish directory `dist`, asset cache headers, and SPA redirects.
3. Note: Express routes in `server.ts` (`/api/newsletter`, `/api/contact`) run when deployed on Node runtimes (such as a container/Render/Fly or adapted to Netlify Functions / Vercel Serverless Functions). Static editorial browsing, discovery, recipe scaling, cooking mode, saved recipes, and shopping lists work out of the box on static CDNs.

## 16. Security Considerations

- Never commit `.env` or place `SUPABASE_SERVICE_ROLE_KEY` or `RESEND_API_KEY` in client code.
- Input payloads on `/api/newsletter` and `/api/contact` are strictly validated with Zod and protected by per-IP rate limiting.
- Security headers (`X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Content-Security-Policy`) are configured in `server.ts`, `vercel.json`, and `netlify.toml`.

## 17. Image & Media Licensing

All editorial food photographs in `src/assets/images/` were originally commissioned/generated for this application and stored locally. Secondary recipe, cuisine, and contributor cards render bespoke inline SVG archival plates (`EditorialMedia.tsx`).

## 18. Troubleshooting (Windows & VS Code)

- **Port 3000 already in use**: Close any conflicting Node process (`Get-Process node | Stop-Process` in PowerShell) or set `$env:PORT=3001; npm run dev`.
- **Execution Policy error in PowerShell**: Run `Set-ExecutionPolicy -Scope CurrentUser RemoteSigned` if `npm` scripts are blocked.
- **Line endings on Windows**: Configure Git with `git config --global core.autocrlf input`.

## 19. Future Expansion

The typed repository and PostgreSQL RLS schema support seamless future addition of multi-author editorial publishing, Supabase Storage media uploads, user recipe reviews, meal planning calendars, and paid memberships without rewriting UI components.

## 20. License

MIT License — see `LICENSE`.
