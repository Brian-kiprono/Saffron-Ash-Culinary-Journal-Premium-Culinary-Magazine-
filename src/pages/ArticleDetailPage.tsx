import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  usePageSeo,
} from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { EditorialMedia } from '@/src/components/shared/EditorialMedia';
import { ShareMenu } from '@/src/components/shared/ShareMenu';
import { RecipeCard } from '@/src/components/recipes/RecipeCard';
import { StoryCard } from '@/src/components/editorial/StoryCard';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

export function ArticleDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const article = slug ? editorialRepository.getArticleBySlug(slug) : undefined;
  const author = article ? editorialRepository.getChefById(article.authorId) : undefined;
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    function handleScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(100);
        return;
      }
      setReadProgress(Math.min(100, Math.max(0, Math.round((scrollTop / docHeight) * 100))));
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [slug]);

  const structuredData = useMemo(() => {
    if (!article) return undefined;
    return [
      buildArticleJsonLd(article, author?.name ?? 'Saffron & Ash Editorial'),
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Stories', path: '/stories' },
        { name: article.title, path: `/stories/${article.slug}` },
      ]),
    ];
  }, [article, author]);

  usePageSeo({
    title: article ? article.title : 'Story Not Found',
    description: article ? article.excerpt : 'Editorial story could not be found.',
    structuredData,
  });

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedRecipes = article.relatedRecipeSlugs
    .map((rSlug) => editorialRepository.getRecipeBySlug(rSlug))
    .filter((r): r is NonNullable<typeof r> => Boolean(r));

  const relatedStories = editorialRepository
    .getArticles()
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  const isPhotoEssay = article.layoutKind === 'photo-essay';
  const isInterview = article.layoutKind === 'chef-interview';

  return (
    <article>
      {/* Thin editorial reading depth bar */}
      <div
        aria-hidden="true"
        className="fixed left-0 right-0 top-[61px] z-30 h-0.5 bg-transparent no-print"
      >
        <div
          className="h-full bg-[#14532d] transition-all duration-150"
          style={{ width: `${readProgress}%` }}
        />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
        <Breadcrumbs
          items={[{ label: 'Stories', to: '/stories' }, { label: article.title }]}
        />

        {/* Article Header */}
        <header className={isPhotoEssay ? 'text-center' : ''}>
          <div
            className={`flex flex-wrap items-center gap-2 text-xs text-[#5c5850] ${
              isPhotoEssay ? 'justify-center' : ''
            }`}
          >
            <span className="font-semibold uppercase tracking-[0.14em] text-[#14532d]">
              {article.category}
            </span>
            <span aria-hidden="true">·</span>
            <span>{article.publishedAt}</span>
            {article.updatedAt && (
              <>
                <span aria-hidden="true">·</span>
                <span>Updated {article.updatedAt}</span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span>{article.readingTimeMinutes} min read</span>
          </div>

          <h1 className="mt-3 font-editorial text-4xl font-semibold leading-[1.08] text-[#161614] sm:text-5xl lg:text-6xl">
            {article.title}
          </h1>

          <p
            className={`mt-4 text-lg leading-relaxed text-[#5c5850] sm:text-xl ${
              isPhotoEssay ? 'mx-auto max-w-2xl' : 'max-w-3xl'
            }`}
          >
            {article.subtitle}
          </p>

          <div
            className={`mt-6 flex flex-wrap items-center justify-between gap-4 border-y border-[#e2ded4] py-4 ${
              isPhotoEssay ? 'text-left' : ''
            }`}
          >
            {author ? (
              <div className="text-xs text-[#5c5850]">
                By{' '}
                <Link
                  to={`/chefs/${author.slug}`}
                  className="font-semibold text-[#161614] hover:underline"
                >
                  {author.name}
                </Link>{' '}
                — {author.role}
              </div>
            ) : (
              <div className="text-xs text-[#5c5850]">Saffron &amp; Ash Editorial Desk</div>
            )}

            <ShareMenu title={article.title} />
          </div>
        </header>

        {/* Hero Photograph */}
        <figure className="mt-8">
          <EditorialMedia
            media={article.heroImage}
            title={article.title}
            subtitle={article.category}
            aspectClass="aspect-[16/9]"
            priority
          />
          {article.heroImage.caption && (
            <figcaption className="mt-2.5 font-editorial text-xs italic text-[#6d675d]">
              {article.heroImage.caption} ({article.heroImage.credit})
            </figcaption>
          )}
        </figure>

        {/* Article Body (Asymmetric Reading Column for essays/interviews, wider exhibition flow for photo essays) */}
        <div className="mt-12 grid gap-12 lg:grid-cols-12">
          <div className={isPhotoEssay ? 'lg:col-span-10 lg:col-start-2' : 'lg:col-span-8'}>
            <p className="drop-cap max-w-prose text-lg leading-[1.8] text-[#161614]">
              {article.leadParagraph}
            </p>

            {isInterview && (
              <p className="mt-4 border-y border-[#e2ded4] py-3 text-xs uppercase tracking-[0.14em] text-[#5c5850]">
                Editorial Conversation · Recorded at the Nairobi Test Hearth
              </p>
            )}

            <div className="mt-8 space-y-10">
              {article.sections.map((section) => (
                <section key={section.id} className="space-y-5">
                  {section.heading && (
                    <h2 className="font-editorial text-3xl font-semibold text-[#161614]">
                      {section.heading}
                    </h2>
                  )}

                  {section.paragraphs.map((para, idx) => (
                    <p
                      key={idx}
                      className="max-w-prose text-base leading-[1.8] text-[#2c2a26] sm:text-[17px]"
                    >
                      {para}
                    </p>
                  ))}

                  {section.pullQuote && (
                    <blockquote className="my-8 border-y border-[#d6d0c4] py-6 font-editorial text-2xl italic leading-snug text-[#161614] sm:text-3xl">
                      “{section.pullQuote}”
                    </blockquote>
                  )}

                  {section.figure && (
                    <figure className="my-8">
                      <EditorialMedia
                        media={section.figure.image}
                        aspectClass="aspect-[4/3]"
                      />
                      {section.figure.image.caption && (
                        <figcaption className="mt-2 font-editorial text-xs italic text-[#6d675d]">
                          {section.figure.figureNumber} — {section.figure.image.caption}
                        </figcaption>
                      )}
                    </figure>
                  )}
                </section>
              ))}
            </div>

            {/* Author Biography Box */}
            {author && (
              <aside className="mt-12 border border-[#dcd7cb] bg-[#f1efe9]/70 p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
                  About the Contributor
                </p>
                <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#161614]">
                  <Link to={`/chefs/${author.slug}`} className="hover:underline">
                    {author.name}
                  </Link>
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c5850]">{author.biography}</p>
                <p className="mt-2 text-xs text-[#6d675d]">{author.editorialNote}</p>
              </aside>
            )}
          </div>

          {/* Margin Column for non-photo-essay layouts */}
          {!isPhotoEssay && (
            <aside className="space-y-8 lg:col-span-4">
              <div className="border border-[#e2ded4] bg-white p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5c5850]">
                  In This Dispatch
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#161614]">
                  {article.sections
                    .filter((s) => s.heading)
                    .map((s) => (
                      <li key={s.id} className="border-b border-[#efece4] pb-2 last:border-b-0">
                        {s.heading}
                      </li>
                    ))}
                </ul>
              </div>

              {relatedRecipes.length > 0 && (
                <div className="border border-[#e2ded4] bg-white p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
                    Cook Along
                  </p>
                  <ul className="mt-3 space-y-3 text-sm">
                    {relatedRecipes.map((rec) => (
                      <li key={rec.id} className="border-b border-[#efece4] pb-3 last:border-b-0">
                        <Link
                          to={`/recipes/${rec.slug}`}
                          className="font-editorial text-lg font-semibold text-[#161614] hover:text-[#14532d]"
                        >
                          {rec.title}
                        </Link>
                        <p className="mt-0.5 text-xs text-[#5c5850]">
                          {rec.totalTimeMinutes} min · {rec.difficulty}
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </aside>
          )}
        </div>

        {/* Related Recipes Grid */}
        {relatedRecipes.length > 0 && (
          <section className="mt-16 border-t border-[#e2ded4] pt-12">
            <h2 className="font-editorial text-3xl font-semibold text-[#161614]">
              Recipes Featured in This Story
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-3">
              {relatedRecipes.map((rec) => (
                <RecipeCard key={rec.id} recipe={rec} />
              ))}
            </div>
          </section>
        )}

        {/* Related Stories */}
        <section className="mt-16 border-t border-[#e2ded4] pt-12">
          <h2 className="font-editorial text-3xl font-semibold text-[#161614]">
            More from Saffron &amp; Ash
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {relatedStories.map((st) => (
              <StoryCard key={st.id} article={st} />
            ))}
          </div>
        </section>
      </div>
    </article>
  );
}
