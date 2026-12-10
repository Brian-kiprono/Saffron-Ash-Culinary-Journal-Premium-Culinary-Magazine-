import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { buildBreadcrumbJsonLd, buildChefJsonLd, usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { EditorialMedia } from '@/src/components/shared/EditorialMedia';
import { RecipeCard } from '@/src/components/recipes/RecipeCard';
import { StoryCard } from '@/src/components/editorial/StoryCard';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

export function ChefDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const chef = slug ? editorialRepository.getChefBySlug(slug) : undefined;

  const structuredData = useMemo(() => {
    if (!chef) return undefined;
    return [
      buildChefJsonLd(chef),
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Chefs', path: '/chefs' },
        { name: chef.name, path: `/chefs/${chef.slug}` },
      ]),
    ];
  }, [chef]);

  usePageSeo({
    title: chef ? chef.name : 'Contributor Not Found',
    description: chef ? chef.specialty : 'Contributor profile not found.',
    structuredData,
  });

  if (!chef) {
    return <NotFoundPage />;
  }

  const recipes = editorialRepository.getRecipesByAuthor(chef.id);
  const articles = editorialRepository.getArticlesByAuthor(chef.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Chefs', to: '/chefs' }, { label: chef.name }]} />

      <header className="grid gap-10 border-b border-[#e2ded4] pb-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-4">
          <EditorialMedia
            media={chef.portrait}
            title={chef.name}
            subtitle={chef.city}
            aspectClass="aspect-[3/4]"
            priority
          />
        </div>

        <div className="lg:col-span-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
            {chef.city}
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
            {chef.name}
          </h1>
          <p className="mt-2 text-base font-medium text-[#5c5850]">{chef.role}</p>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#2c2a26]">
            {chef.biography}
          </p>

          <div className="mt-6">
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5c5850]">
              Culinary Focus
            </h2>
            <p className="mt-2 text-sm text-[#161614]">{chef.culinaryInterests.join(' · ')}</p>
          </div>

          <p className="mt-5 border-t border-[#e2ded4] pt-4 text-xs text-[#6d675d]">
            {chef.editorialNote}
            {chef.socialHandle ? ` · Handle: ${chef.socialHandle}` : ''}
          </p>
        </div>
      </header>

      {articles.length > 0 && (
        <section className="mt-12 border-b border-[#e2ded4] pb-12">
          <h2 className="font-editorial text-3xl font-semibold text-[#161614]">
            Published Stories by {chef.name}
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {articles.map((art) => (
              <StoryCard key={art.id} article={art} />
            ))}
          </div>
        </section>
      )}

      {recipes.length > 0 && (
        <section className="mt-12">
          <h2 className="font-editorial text-3xl font-semibold text-[#161614]">
            Recipes by {chef.name}
          </h2>
          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {recipes.map((rec) => (
              <RecipeCard key={rec.id} recipe={rec} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
