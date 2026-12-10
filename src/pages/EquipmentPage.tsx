import { Link } from 'react-router-dom';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';

export function EquipmentPage() {
  const equipment = editorialRepository.getEquipment();

  usePageSeo({
    title: 'Kitchen & Equipment Guides',
    description:
      'Independent evaluations of cast-iron skillets, granite mortars, digital gram scales, enameled Dutch ovens, and essential cutlery.',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Guides', to: '/techniques' }, { label: 'Kitchen & Equipment' }]} />

      <div className="flex flex-col gap-5 border-b border-[#e2ded4] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
            Essential Hardware
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
            Kitchen &amp; Equipment Guides
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5c5850]">
            Unsponsored editorial notes on the durable cookware, knives, and stone tools that earn
            counter space every day.
          </p>
        </div>

        <nav aria-label="Guide sections" className="flex flex-wrap gap-2 text-xs">
          <Link to="/techniques" className="border border-[#d6d0c4] bg-white px-3.5 py-2 font-medium text-[#161614] hover:border-[#161614]">
            Techniques
          </Link>
          <Link to="/ingredients" className="border border-[#d6d0c4] bg-white px-3.5 py-2 font-medium text-[#161614] hover:border-[#161614]">
            Ingredients
          </Link>
          <Link to="/equipment" className="border border-[#161614] bg-[#161614] px-3.5 py-2 font-medium text-white">
            Equipment
          </Link>
        </nav>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {equipment.map((item) => (
          <article key={item.id} className="border border-[#dcd7cb] bg-white p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
              {item.category}
            </p>
            <h2 className="mt-1.5 font-editorial text-3xl font-semibold text-[#161614]">
              {item.name}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#2c2a26]">{item.whyItMatters}</p>

            <div className="mt-5 border-t border-[#efece4] pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5c5850]">
                What to Look For
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-[#5c5850]">
                {item.whatToLookFor.map((point) => (
                  <li key={point}>• {point}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 border-t border-[#efece4] pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-[#5c5850]">
                Care &amp; Longevity
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#5c5850]">
                {item.careAndMaintenance}
              </p>
            </div>

            <div className="mt-5 border-t border-[#efece4] pt-4 text-xs">
              <span className="font-semibold text-[#161614]">Ideal for: </span>
              {item.recommendedForRecipes.map((slug, i) => {
                const rec = editorialRepository.getRecipeBySlug(slug);
                if (!rec) return null;
                return (
                  <span key={slug}>
                    {i > 0 && ' · '}
                    <Link to={`/recipes/${rec.slug}`} className="text-[#14532d] underline">
                      {rec.title}
                    </Link>
                  </span>
                );
              })}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
