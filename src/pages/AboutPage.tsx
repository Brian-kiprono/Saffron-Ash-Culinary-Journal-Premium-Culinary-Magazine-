import { Link } from 'react-router-dom';
import { BRAND_CONFIG } from '@/src/lib/config/site';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';

export function AboutPage() {
  const chefs = editorialRepository.getChefs();

  usePageSeo({
    title: 'About Saffron & Ash',
    description:
      'Learn about Saffron & Ash, our editorial standards, Kenyan and East African culinary focus, image licensing, and contributor team.',
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'About the Publication' }]} />

      <header className="border-b border-[#e2ded4] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
          Masthead &amp; Philosophy
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
          About {BRAND_CONFIG.name}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#5c5850]">
          {BRAND_CONFIG.name} is an independent digital culinary publication built around a simple
          conviction: East African food traditions deserve the same editorial rigor, photography,
          and recipe testing given to European, Japanese, and Levantine kitchens.
        </p>
      </header>

      <div className="mt-10 grid gap-10 border-b border-[#e2ded4] pb-10 md:grid-cols-2">
        <div>
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            Editorial Standards &amp; Recipe Testing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5c5850]">
            Every recipe uses structured metric and imperial quantities rather than ambiguous text
            guessing. Where ingredients cannot be reliably converted between count and weight (such
            as whole green cardamom pods or bunches of sukuma wiki), we keep natural culinary units
            intact.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#5c5850]">
            We never invent nutritional claims or claim dishes are allergen-free unless preparation
            guarantees it. Instead, every dish provides clear ingredient-level allergen disclosures.
          </p>
        </div>

        <div>
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            Advertising, Partnerships &amp; Image Licensing
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#5c5850]">
            Equipment evaluations and ingredient guides are independent of sponsorship. For
            editorial partnerships or print inquiries, reach our desk via{' '}
            <Link to="/contact" className="text-[#14532d] underline">
              Contact &amp; Pitches
            </Link>
            .
          </p>
          <p className="mt-3 text-sm leading-relaxed text-[#5c5850]">
            Featured photography assets are original commissions stored locally within the
            repository, supplemented by custom SVG botanical archival plates—ensuring zero broken
            external stock links.
          </p>
        </div>
      </div>

      <section className="mt-10">
        <h2 className="font-editorial text-3xl font-semibold text-[#161614]">
          Illustrative Editorial Contributors
        </h2>
        <p className="mt-2 text-xs text-[#6d675d]">{BRAND_CONFIG.illustrativeNotice}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {chefs.map((chef) => (
            <div key={chef.id} className="border border-[#e2ded4] bg-white p-5">
              <p className="text-xs font-medium text-[#14532d]">{chef.city}</p>
              <h3 className="mt-1 font-editorial text-2xl font-semibold text-[#161614]">
                <Link to={`/chefs/${chef.slug}`} className="hover:underline">
                  {chef.name}
                </Link>
              </h3>
              <p className="mt-1 text-xs text-[#5c5850]">{chef.role}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
