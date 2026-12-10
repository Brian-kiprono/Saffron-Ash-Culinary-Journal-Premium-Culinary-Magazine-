import { Link } from 'react-router-dom';
import { CATEGORY_DEFINITIONS } from '@/src/lib/config/site';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';

export function CategoriesIndexPage() {
  usePageSeo({
    title: 'Recipe Categories',
    description:
      'Browse Saffron & Ash recipes by meal, dietary focus, and kitchen style—from breakfast mandazi and quick vegan suppers to baking and spiced drinks.',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Recipes', to: '/recipes' }, { label: 'Categories' }]} />

      <div className="border-b border-[#e2ded4] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
          Curated Index
        </p>
        <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
          Recipe Categories
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#5c5850]">
          Explore every dish in the Saffron &amp; Ash archive organized by meal occasion, baking
          discipline, and dietary focus.
        </p>
      </div>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORY_DEFINITIONS.map((cat) => {
          const matching = editorialRepository.getRecipesByCategory(cat.slug);
          return (
            <Link
              key={cat.slug}
              to={`/${cat.slug}`}
              className="group flex flex-col justify-between border border-[#e2ded4] bg-white p-6 transition-colors hover:border-[#161614]"
            >
              <div>
                <p className="font-mono text-xs text-[#5c5850] tabular-nums">
                  {matching.length} {matching.length === 1 ? 'recipe' : 'recipes'}
                </p>
                <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#161614] group-hover:text-[#14532d]">
                  {cat.label}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5c5850]">
                  {cat.shortDescription}
                </p>
              </div>
              <span className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d] group-hover:underline">
                Open {cat.label} →
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
