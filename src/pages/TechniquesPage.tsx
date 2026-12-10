import { Link } from 'react-router-dom';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';

export function TechniquesPage() {
  const techniques = editorialRepository.getTechniques();

  usePageSeo({
    title: 'Cooking Techniques Guide',
    description:
      'Step-by-step culinary fundamentals covering blooming whole spices, coconut emulsions, charcoal searing, tahini whipping, and spelt pastry.',
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Guides' }, { label: 'Cooking Techniques' }]} />

      <div className="flex flex-col gap-5 border-b border-[#e2ded4] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
            Kitchen Craft
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
            Cooking Techniques
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5c5850]">
            Foundational kitchen methods explained through heat, texture, and timing—so recipes
            become instincts you can repeat without looking down.
          </p>
        </div>

        <nav aria-label="Guide sections" className="flex flex-wrap gap-2 text-xs">
          <Link to="/techniques" className="border border-[#161614] bg-[#161614] px-3.5 py-2 font-medium text-white">
            Techniques
          </Link>
          <Link to="/ingredients" className="border border-[#d6d0c4] bg-white px-3.5 py-2 font-medium text-[#161614] hover:border-[#161614]">
            Ingredients
          </Link>
          <Link to="/equipment" className="border border-[#d6d0c4] bg-white px-3.5 py-2 font-medium text-[#161614] hover:border-[#161614]">
            Equipment
          </Link>
        </nav>
      </div>

      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {techniques.map((tech, idx) => (
          <article key={tech.id} className="border border-[#dcd7cb] bg-white p-6 sm:p-8">
            <div className="flex items-center gap-2 text-xs text-[#5c5850]">
              <span className="font-mono font-semibold text-[#14532d]">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span aria-hidden="true">·</span>
              <span>{tech.category}</span>
              <span aria-hidden="true">·</span>
              <span>{tech.skillLevel}</span>
              <span aria-hidden="true">·</span>
              <span>{tech.timeRequired}</span>
            </div>

            <h2 className="mt-2 font-editorial text-3xl font-semibold text-[#161614]">
              {tech.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#5c5850]">{tech.summary}</p>

            <div className="mt-5 border-t border-[#efece4] pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
                Key Principles
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-[#161614]">
                {tech.keyPrinciples.map((p) => (
                  <li key={p}>• {p}</li>
                ))}
              </ul>
            </div>

            <div className="mt-4 border-t border-[#efece4] pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#92400e]">
                Common Mistakes to Avoid
              </h3>
              <ul className="mt-2 space-y-1.5 text-sm text-[#5c5850]">
                {tech.commonMistakes.map((m) => (
                  <li key={m}>• {m}</li>
                ))}
              </ul>
            </div>

            {tech.relatedRecipeSlugs.length > 0 && (
              <div className="mt-5 border-t border-[#efece4] pt-4 text-xs">
                <span className="font-semibold text-[#161614]">Practice with: </span>
                {tech.relatedRecipeSlugs.map((slug, i) => {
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
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
