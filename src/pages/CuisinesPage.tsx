import { Link } from 'react-router-dom';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { EditorialMedia } from '@/src/components/shared/EditorialMedia';

export function CuisinesPage() {
  const cuisines = editorialRepository.getCuisines();

  usePageSeo({
    title: 'Global Cuisines & Regional Pantries',
    description:
      'Explore Kenyan & East African coastal and highland kitchens alongside West African, Japanese, Levantine, Mediterranean, and Latin American culinary traditions.',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Global Cuisines' }]} />

      <div className="border-b border-[#e2ded4] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
          Regional Pantry Atlas
        </p>
        <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
          Global Cuisines &amp; Traditions
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5c5850]">
          Dedicated regional dossiers examining essential pantry staples, cooking methods, and the
          tested dishes that define each table—with East African culinary culture at our editorial
          core.
        </p>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {cuisines.map((cuisine) => {
          const count = editorialRepository.getRecipesByCuisine(cuisine.slug).length;
          return (
            <Link
              key={cuisine.slug}
              to={`/cuisines/${cuisine.slug}`}
              className="group flex flex-col border border-[#e2ded4] bg-white transition-colors hover:border-[#161614]"
            >
              <EditorialMedia
                media={{
                  src:
                    cuisine.slug === 'kenyan-east-african'
                      ? '/src/assets/images/hero_swahili_feast_1796923183547.jpg'
                      : cuisine.slug === 'west-african'
                        ? '/src/assets/images/dish_jollof_fonio_peppers_1796923903855.jpg'
                        : cuisine.slug === 'japanese'
                          ? '/src/assets/images/dish_miso_roasted_aubergine_1796923184640.jpg'
                          : cuisine.slug === 'levantine'
                            ? '/src/assets/images/dish_zaatar_flatbread_labneh_1796923905390.jpg'
                            : cuisine.slug === 'mediterranean'
                              ? '/src/assets/images/dish_sourdough_citrus_tart_1796923184203.jpg'
                              : '/src/assets/images/dish_plantain_tostadas_1796923904768.jpg',
                  alt: `${cuisine.name} culinary dossier`,
                  plateMotif: cuisine.motif,
                  treatment: 'plate',
                  credit: 'Saffron & Ash Atlas',
                  license: 'Original',
                }}
                title={cuisine.name}
                subtitle={cuisine.region}
                aspectClass="aspect-[4/3]"
              />
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#5c5850]">
                    <span className="font-medium text-[#14532d]">{cuisine.region}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{count} recipes</span>
                  </div>
                  <h2 className="mt-1.5 font-editorial text-3xl font-semibold text-[#161614] group-hover:text-[#14532d]">
                    {cuisine.name}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-[#5c5850]">{cuisine.summary}</p>
                </div>
                <span className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-[#161614] group-hover:text-[#14532d]">
                  Open Cuisine Dossier →
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
