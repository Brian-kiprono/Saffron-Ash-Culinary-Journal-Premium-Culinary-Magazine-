import { useParams } from 'react-router-dom';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { RecipeCard } from '@/src/components/recipes/RecipeCard';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

export function CuisineDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const cuisine = slug ? editorialRepository.getCuisineBySlug(slug) : undefined;

  usePageSeo({
    title: cuisine ? `${cuisine.name} Cuisine` : 'Cuisine Not Found',
    description: cuisine ? cuisine.summary : 'Cuisine guide not found.',
  });

  if (!cuisine) {
    return <NotFoundPage />;
  }

  const recipes = editorialRepository.getRecipesByCuisine(cuisine.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[{ label: 'Global Cuisines', to: '/cuisines' }, { label: cuisine.name }]}
      />

      <header className="border-b border-[#e2ded4] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
          {cuisine.region}
        </p>
        <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
          {cuisine.name}
        </h1>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#5c5850]">
          {cuisine.summary}
        </p>
      </header>

      <div className="mt-10 grid gap-10 border-b border-[#e2ded4] pb-12 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            Culinary Geography &amp; Rhythm
          </h2>
          <p className="mt-3 text-base leading-relaxed text-[#2c2a26]">{cuisine.culturalEssay}</p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
          <div className="border border-[#dcd7cb] bg-white p-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
              Pantry Essentials
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#161614]">
              {cuisine.pantryEssentials.map((item) => (
                <li key={item} className="border-b border-[#efece4] pb-2 last:border-b-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="border border-[#dcd7cb] bg-white p-5">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
              Signature Techniques
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-[#5c5850]">
              {cuisine.signatureTechniques.map((tech) => (
                <li key={tech} className="border-b border-[#efece4] pb-2 last:border-b-0">
                  {tech}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <section className="mt-12">
        <h2 className="font-editorial text-3xl font-semibold text-[#161614]">
          Recipes from {cuisine.name}
        </h2>
        <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </div>
  );
}
