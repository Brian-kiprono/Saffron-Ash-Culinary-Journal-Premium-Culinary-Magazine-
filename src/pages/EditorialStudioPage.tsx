import { useState } from 'react';
import { Copy } from 'lucide-react';
import { RUNTIME_CONFIG } from '@/src/lib/config/site';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { useReader } from '@/src/context/ReaderContext';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';

export function EditorialStudioPage() {
  const { showToast } = useReader();
  const isDev = import.meta.env.DEV;
  const [draftTitle, setDraftTitle] = useState('Coastal Tamarind Roasted Sweet Potatoes');
  const [draftCuisine, setDraftCuisine] = useState('kenyan-east-african');
  const [draftPrep, setDraftPrep] = useState(15);
  const [draftCook, setDraftCook] = useState(30);
  const [draftServings, setDraftServings] = useState(4);
  const [draftSummary, setDraftSummary] = useState(
    'Wedges of sweet potato roasted crisp and glazed with reduced tamarind, chili, and toasted sesame.',
  );

  usePageSeo({
    title: 'Editorial CMS Studio (Development Preview)',
    description:
      'Local development editorial workspace and schema preview for recipe drafts, articles, and content governance.',
  });

  const recipes = editorialRepository.getRecipes();
  const articles = editorialRepository.getArticles();
  const chefs = editorialRepository.getChefs();

  const generatedPayload = JSON.stringify(
    {
      id: `rec-draft-${draftTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 28)}`,
      slug: draftTitle.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''),
      title: draftTitle,
      subtitle: draftSummary,
      cuisineSlug: draftCuisine,
      prepTimeMinutes: draftPrep,
      cookTimeMinutes: draftCook,
      totalTimeMinutes: draftPrep + draftCook,
      servings: draftServings,
      status: 'draft',
    },
    null,
    2,
  );

  async function handleCopyDraft() {
    try {
      await navigator.clipboard.writeText(generatedPayload);
      showToast('Structured recipe draft JSON copied');
    } catch {
      showToast('Copy JSON directly from the preview pane');
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Editorial Studio' }]} />

      <div className="border-b border-[#e2ded4] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#92400e]">
          {isDev ? 'Development-Only Workspace' : 'Protected CMS Preview'}
        </p>
        <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
          Editorial CMS Architecture
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#5c5850]">
          In production, editorial publishing requires authenticated editor roles enforced by
          Supabase Row Level Security and server-side session checks—never client-only routes or
          hardcoded passwords. In local development without remote auth, this studio provides a
          read-only inventory and structured recipe-draft JSON composer.
        </p>
      </div>

      {!isDev && !RUNTIME_CONFIG.isSupabaseConfigured ? (
        <div className="mt-8 border border-[#d6d0c4] bg-white p-8">
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            Privileged CMS Publishing Disabled in Public Production Mode
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5c5850]">
            To enable authenticated editorial publishing in production, configure Supabase Auth,
            assign the <code className="font-mono">editor</code> role in user metadata, and connect
            the PostgreSQL migrations in <code className="font-mono">supabase/migrations/</code>.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Inventory Summary */}
          <section className="space-y-6 lg:col-span-5">
            <div className="border border-[#dcd7cb] bg-white p-6">
              <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
                Published Library Inventory
              </h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between border-b border-[#efece4] pb-2">
                  <dt className="text-[#5c5850]">Published Recipes</dt>
                  <dd className="font-mono font-semibold tabular-nums">{recipes.length}</dd>
                </div>
                <div className="flex justify-between border-b border-[#efece4] pb-2">
                  <dt className="text-[#5c5850]">Editorial Articles</dt>
                  <dd className="font-mono font-semibold tabular-nums">{articles.length}</dd>
                </div>
                <div className="flex justify-between border-b border-[#efece4] pb-2">
                  <dt className="text-[#5c5850]">Contributor Profiles</dt>
                  <dd className="font-mono font-semibold tabular-nums">{chefs.length}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[#5c5850]">Data Repository Mode</dt>
                  <dd className="font-mono text-xs font-semibold text-[#14532d]">
                    {editorialRepository.mode}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="border border-[#dcd7cb] bg-[#f1efe9]/70 p-6 text-xs leading-relaxed text-[#5c5850]">
              <h3 className="font-semibold uppercase tracking-wider text-[#161614]">
                RBAC &amp; Draft Isolation Policy
              </h3>
              <p className="mt-2">
                Public queries filter strictly on <code className="font-mono">status = 'published'</code>.
                Drafts remain invisible to public visitors and require an authenticated editor role
                in PostgreSQL RLS policies.
              </p>
            </div>
          </section>

          {/* Local Recipe Draft Schema Composer */}
          <section className="border border-[#dcd7cb] bg-white p-6 lg:col-span-7">
            <div className="flex items-center justify-between border-b border-[#e2ded4] pb-4">
              <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
                Recipe Draft Schema Composer
              </h2>
              <button
                type="button"
                onClick={handleCopyDraft}
                className="inline-flex items-center gap-1.5 border border-[#161614] px-3 py-1.5 text-xs font-medium text-[#161614] hover:bg-[#161614] hover:text-white"
              >
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Draft JSON</span>
              </button>
            </div>

            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#161614]">Recipe Title</label>
                <input
                  type="text"
                  value={draftTitle}
                  onChange={(e) => setDraftTitle(e.target.value)}
                  className="mt-1 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#161614]">Cuisine</label>
                <select
                  value={draftCuisine}
                  onChange={(e) => setDraftCuisine(e.target.value)}
                  className="mt-1 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm"
                >
                  {editorialRepository.getCuisines().map((c) => (
                    <option key={c.slug} value={c.slug}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#161614]">Servings</label>
                <input
                  type="number"
                  min={1}
                  value={draftServings}
                  onChange={(e) => setDraftServings(Number(e.target.value) || 1)}
                  className="mt-1 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#161614]">Prep (min)</label>
                <input
                  type="number"
                  min={0}
                  value={draftPrep}
                  onChange={(e) => setDraftPrep(Number(e.target.value) || 0)}
                  className="mt-1 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm tabular-nums"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-[#161614]">Cook (min)</label>
                <input
                  type="number"
                  min={0}
                  value={draftCook}
                  onChange={(e) => setDraftCook(Number(e.target.value) || 0)}
                  className="mt-1 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm tabular-nums"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-[#161614]">Editorial Deck</label>
                <textarea
                  rows={2}
                  value={draftSummary}
                  onChange={(e) => setDraftSummary(e.target.value)}
                  className="mt-1 w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm"
                />
              </div>
            </div>

            <pre className="mt-5 overflow-x-auto border border-[#e2ded4] bg-[#faf9f6] p-4 font-mono text-xs text-[#161614]">
              {generatedPayload}
            </pre>
          </section>
        </div>
      )}
    </div>
  );
}
