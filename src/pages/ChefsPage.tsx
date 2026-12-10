import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { ChefCard } from '@/src/components/chefs/ChefCard';

export function ChefsPage() {
  const chefs = editorialRepository.getChefs();

  usePageSeo({
    title: 'Chefs & Editorial Contributors',
    description:
      'Meet the culinary editors, regional pantry researchers, and recipe developers behind Saffron & Ash.',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Chefs & Contributors' }]} />

      <div className="border-b border-[#e2ded4] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
          Masthead &amp; Kitchen Voices
        </p>
        <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
          Chefs &amp; Contributors
        </h1>
        <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#5c5850]">
          Our culinary editors and recipe developers bring distinct regional specialties—from
          Kenyan coastal seafood and open-fire roasting to fermentation and heritage-grain baking.
        </p>
        <p className="mt-2 text-xs text-[#6d675d]">
          Editorial disclosure: Contributor profiles below are illustrative publication characters
          created for this starter editorial library.
        </p>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {chefs.map((chef) => (
          <ChefCard key={chef.id} chef={chef} />
        ))}
      </div>
    </div>
  );
}
