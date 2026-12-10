import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { EmptyState } from '@/src/components/shared/EmptyState';

export function IngredientsPage() {
  const [query, setQuery] = useState('');
  const entries = editorialRepository.getIngredients();

  usePageSeo({
    title: 'Ingredients Encyclopedia & Pantry Guide',
    description:
      'Sourcing, seasonality, storage, and culinary uses for sukuma wiki, green cardamom, tamarind pulp, fonio, shiro miso, and whole-grain spelt.',
  });

  const filtered = entries.filter((entry) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      entry.name.toLowerCase().includes(q) ||
      entry.region.toLowerCase().includes(q) ||
      entry.flavorProfile.toLowerCase().includes(q)
    );
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Guides', to: '/techniques' }, { label: 'Ingredients Guide' }]} />

      <div className="flex flex-col gap-5 border-b border-[#e2ded4] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
            Pantry Reference
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
            Ingredients Encyclopedia
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5c5850]">
            Detailed sourcing, storage notes, and reliable substitutions for the greens, whole
            spices, grains, and ferments that anchor our kitchen.
          </p>
        </div>

        <nav aria-label="Guide sections" className="flex flex-wrap gap-2 text-xs">
          <Link to="/techniques" className="border border-[#d6d0c4] bg-white px-3.5 py-2 font-medium text-[#161614] hover:border-[#161614]">
            Techniques
          </Link>
          <Link to="/ingredients" className="border border-[#161614] bg-[#161614] px-3.5 py-2 font-medium text-white">
            Ingredients
          </Link>
          <Link to="/equipment" className="border border-[#d6d0c4] bg-white px-3.5 py-2 font-medium text-[#161614] hover:border-[#161614]">
            Equipment
          </Link>
        </nav>
      </div>

      <div className="mt-6 max-w-md">
        <label htmlFor="ingredient-guide-search" className="sr-only">
          Filter ingredients
        </label>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d675d]" />
          <input
            id="ingredient-guide-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter ingredients by name, origin, or flavor..."
            className="w-full border border-[#d6d0c4] bg-white py-2.5 pl-9 pr-3 text-sm text-[#161614]"
          />
        </div>
      </div>

      <div className="mt-8">
        {filtered.length === 0 ? (
          <EmptyState
            title="No ingredients match that search"
            description="Try searching for cardamom, tamarind, sukuma, fonio, or miso."
            actionLabel="Show All Ingredients"
            onAction={() => setQuery('')}
          />
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filtered.map((item) => (
              <article key={item.id} className="border border-[#dcd7cb] bg-white p-6">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5c5850]">
                  <span className="font-medium text-[#14532d]">{item.region}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.seasonality}</span>
                </div>
                <h2 className="mt-1.5 font-editorial text-2xl font-semibold text-[#161614]">
                  {item.name}
                </h2>
                <p className="mt-0.5 font-editorial text-xs italic text-[#6d675d]">
                  {item.botanicalOrOrigin}
                </p>

                <dl className="mt-4 space-y-3 border-t border-[#efece4] pt-4 text-sm">
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5c5850]">
                      Flavor Profile
                    </dt>
                    <dd className="mt-0.5 text-[#161614]">{item.flavorProfile}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5c5850]">
                      Selection &amp; Storage
                    </dt>
                    <dd className="mt-0.5 text-[#5c5850]">{item.selectionAndStorage}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5c5850]">
                      Culinary Uses
                    </dt>
                    <dd className="mt-0.5 text-[#5c5850]">{item.culinaryUses.join(' ')}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-semibold uppercase tracking-wider text-[#5c5850]">
                      Substitutions
                    </dt>
                    <dd className="mt-0.5 text-[#5c5850]">{item.substitutions.join(' · ')}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
