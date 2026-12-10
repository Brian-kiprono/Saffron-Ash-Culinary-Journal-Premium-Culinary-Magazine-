import React, { useState } from 'react';
import { RUNTIME_CONFIG } from '@/src/lib/config/site';
import {
  sendPasswordResetWithSupabase,
  signInWithSupabase,
  signUpWithSupabase,
} from '@/src/lib/services/authService';
import { useReader } from '@/src/context/ReaderContext';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';

export function AccountPage() {
  const { authUser, refreshAuthUser, signOut, savedRecipes, shoppingList } = useReader();
  const [tab, setTab] = useState<'signin' | 'signup' | 'reset'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  usePageSeo({
    title: 'Account & Synchronization',
    description:
      'Manage your Saffron & Ash reader account, Guest Mode storage, and optional Supabase cloud synchronization.',
  });

  const configured = RUNTIME_CONFIG.isSupabaseConfigured;

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    if (tab === 'signin') {
      const res = await signInWithSupabase(email, password);
      setMessage(res.message);
      if (res.ok) await refreshAuthUser();
    } else if (tab === 'signup') {
      const res = await signUpWithSupabase(email, password, displayName || 'Reader');
      setMessage(res.message);
    } else {
      const res = await sendPasswordResetWithSupabase(email);
      setMessage(res.message);
    }
    setLoading(false);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Account & Sync' }]} />

      <div className="border-b border-[#e2ded4] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
          Reader Profile &amp; Architecture
        </p>
        <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
          Account &amp; Cloud Sync
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#5c5850]">
          {configured
            ? 'Supabase Authentication is connected via public environment credentials.'
            : 'Currently operating in transparent Local Guest Mode. Saved recipes and shopping lists are persisted directly in your browser without requiring credentials.'}
        </p>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <section className="border border-[#dcd7cb] bg-white p-6 lg:col-span-7">
          {authUser ? (
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
                Authenticated Session
              </p>
              <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#161614]">
                {authUser.displayName}
              </h2>
              <p className="mt-1 text-sm text-[#5c5850]">{authUser.email}</p>
              <p className="mt-3 text-xs text-[#6d675d]">
                Provider: {authUser.provider} · Role: {authUser.role}
              </p>
              <button
                type="button"
                onClick={() => void signOut()}
                className="mt-6 border border-[#161614] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#161614] hover:bg-[#161614] hover:text-white"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <div>
              <div className="flex gap-1 bg-[#f1efe9] p-1 text-xs">
                {[
                  { id: 'signin', label: 'Sign In' },
                  { id: 'signup', label: 'Create Account' },
                  { id: 'reset', label: 'Reset Password' },
                ].map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setTab(item.id as 'signin' | 'signup' | 'reset');
                      setMessage(null);
                    }}
                    className={`flex-1 py-2 font-medium transition-colors ${
                      tab === item.id ? 'bg-[#161614] text-white' : 'text-[#5c5850]'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {!configured && (
                <div className="mt-5 border border-[#d6d0c4] bg-[#faf9f6] p-4 text-xs leading-relaxed text-[#5c5850]">
                  <p className="font-semibold text-[#161614]">
                    Guest Mode Active — Supabase Not Configured
                  </p>
                  <p className="mt-1">
                    No fake login is simulated. To enable real email/password authentication and
                    PostgreSQL sync, set <code className="font-mono">VITE_SUPABASE_URL</code> and{' '}
                    <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> in{' '}
                    <code className="font-mono">.env</code> and run{' '}
                    <code className="font-mono">supabase/migrations/001_initial_schema.sql</code>.
                  </p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                {tab === 'signup' && (
                  <div>
                    <label htmlFor="auth-name" className="block text-xs font-medium text-[#161614]">
                      Display Name
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      className="mt-1 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm"
                    />
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="block text-xs font-medium text-[#161614]">
                    Email Address
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm"
                  />
                </div>

                {tab !== 'reset' && (
                  <div>
                    <label
                      htmlFor="auth-password"
                      className="block text-xs font-medium text-[#161614]"
                    >
                      Password
                    </label>
                    <input
                      id="auth-password"
                      type="password"
                      required
                      minLength={8}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="mt-1 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm"
                    />
                  </div>
                )}

                {message && (
                  <p role="status" className="text-xs leading-relaxed text-[#92400e]">
                    {message}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading || !configured}
                  className="border border-[#161614] bg-[#161614] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#14532d] disabled:opacity-45"
                >
                  {loading
                    ? 'Processing...'
                    : tab === 'signin'
                      ? 'Sign In'
                      : tab === 'signup'
                        ? 'Register Account'
                        : 'Send Reset Email'}
                </button>
              </form>
            </div>
          )}
        </section>

        <aside className="space-y-4 border border-[#dcd7cb] bg-[#f1efe9]/70 p-6 lg:col-span-5">
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            Local Storage Summary
          </h2>
          <dl className="space-y-3 text-sm">
            <div className="flex justify-between border-b border-[#dcd7cb] pb-2">
              <dt className="text-[#5c5850]">Operating Mode</dt>
              <dd className="font-mono text-xs font-semibold text-[#161614]">
                {configured ? 'Supabase Connected' : 'Local Guest Mode'}
              </dd>
            </div>
            <div className="flex justify-between border-b border-[#dcd7cb] pb-2">
              <dt className="text-[#5c5850]">Saved Recipes</dt>
              <dd className="font-mono font-semibold tabular-nums">{savedRecipes.length}</dd>
            </div>
            <div className="flex justify-between border-b border-[#dcd7cb] pb-2">
              <dt className="text-[#5c5850]">Shopping List Items</dt>
              <dd className="font-mono font-semibold tabular-nums">{shoppingList.length}</dd>
            </div>
          </dl>
          <p className="text-xs leading-relaxed text-[#6d675d]">
            Security note: service-role keys are never referenced in client bundles. Public client
            authentication uses only Supabase’s anonymous public key paired with PostgreSQL Row
            Level Security policies.
          </p>
        </aside>
      </div>
    </div>
  );
}
