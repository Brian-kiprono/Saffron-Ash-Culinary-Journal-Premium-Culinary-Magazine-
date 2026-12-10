import React, { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { newsletterSchema, type NewsletterInput } from '@/src/lib/validation/schemas';
import { submitNewsletterSubscription } from '@/src/lib/services/apiClient';
import { loadLocalNewsletterState, saveLocalNewsletterState } from '@/src/lib/services/storageService';

export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const existingLocal = loadLocalNewsletterState();
  const [email, setEmail] = useState('');
  const [frequency, setFrequency] = useState<NewsletterInput['frequency']>('weekly-dispatch');
  const [consent, setConsent] = useState(false);
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>(
    existingLocal ? 'success' : 'idle',
  );
  const [feedback, setFeedback] = useState<string>(
    existingLocal
      ? `Local demo preference saved for ${existingLocal.email}. Connect RESEND_API_KEY on the server to send live dispatches.`
      : '',
  );
  const [modeNote, setModeNote] = useState<'resend' | 'local-demo' | null>(
    existingLocal ? 'local-demo' : null,
  );

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    const parsed = newsletterSchema.safeParse({ email, frequency, consent });
    if (!parsed.success) {
      setStatus('error');
      setFeedback(parsed.error.issues[0]?.message || 'Please check your form entries.');
      return;
    }

    setStatus('loading');
    setFeedback('');

    const res = await submitNewsletterSubscription(parsed.data);
    if (!res.ok) {
      setStatus('error');
      setFeedback(res.message);
      return;
    }

    if (res.mode === 'local-demo') {
      saveLocalNewsletterState({
        email: parsed.data.email,
        frequency: parsed.data.frequency,
        subscribedAt: new Date().toISOString(),
      });
    }

    setStatus('success');
    setModeNote(res.mode);
    setFeedback(res.message);
  }

  return (
    <div className="border border-[#dcd7cb] bg-white p-6 sm:p-8">
      <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
        <div className={compact ? 'lg:col-span-12' : 'lg:col-span-6'}>
          <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#14532d]">
            Sunday Dispatch
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#161614] sm:text-4xl">
            Seasonal recipes and kitchen notes, once a week.
          </h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#5c5850]">
            Receive our Sunday table letter: three tested recipes, one regional pantry deep dive
            from Nairobi to Kyoto, and seasonal market notes. Zero clutter. Unsubscribe anytime.
          </p>
        </div>

        <div className={compact ? 'lg:col-span-12' : 'lg:col-span-6'}>
          {status === 'success' ? (
            <div className="border border-[#14532d]/30 bg-[#f1efe9] p-5">
              <div className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#14532d]" />
                <div>
                  <p className="text-sm font-semibold text-[#161614]">Subscription Recorded</p>
                  <p className="mt-1 text-sm leading-relaxed text-[#5c5850]">{feedback}</p>
                  {modeNote === 'local-demo' && (
                    <p className="mt-2 text-xs text-[#6d675d]">
                      Running in local-demo mode (no external email API key configured).
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => {
                      setStatus('idle');
                      setEmail('');
                      setConsent(false);
                    }}
                    className="mt-3 text-xs font-medium text-[#14532d] underline"
                  >
                    Update subscription email
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label htmlFor="newsletter-email" className="block text-xs font-medium text-[#161614]">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-1.5 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3.5 py-2.5 text-sm text-[#161614] placeholder:text-[#8c857b]"
                  />
                </div>

                <div>
                  <label htmlFor="newsletter-edition" className="block text-xs font-medium text-[#161614]">
                    Edition
                  </label>
                  <select
                    id="newsletter-edition"
                    value={frequency}
                    onChange={(e) =>
                      setFrequency(e.target.value as NewsletterInput['frequency'])
                    }
                    className="mt-1.5 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2.5 text-sm text-[#161614]"
                  >
                    <option value="weekly-dispatch">Weekly Dispatch</option>
                    <option value="east-african-table">East African Table</option>
                    <option value="weekend-baking">Weekend Baking</option>
                  </select>
                </div>
              </div>

              <label className="flex items-start gap-2.5 text-xs leading-relaxed text-[#5c5850]">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 accent-[#14532d]"
                />
                <span>
                  I agree to receive editorial emails from Saffron &amp; Ash and accept the{' '}
                  <a href="/privacy" className="underline hover:text-[#161614]">
                    Privacy Policy
                  </a>
                  .
                </span>
              </label>

              {status === 'error' && feedback && (
                <p role="alert" className="text-xs font-medium text-[#991b1b]">
                  {feedback}
                </p>
              )}

              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full border border-[#156237] bg-[#156237] px-6 py-3 text-xs font-medium uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#0f4d2a] disabled:opacity-60 sm:w-auto"
              >
                {status === 'loading' ? 'Recording...' : 'Subscribe to Dispatch'}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
