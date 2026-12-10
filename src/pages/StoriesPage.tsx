import { useState } from 'react';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { StoryCard } from '@/src/components/editorial/StoryCard';

export function StoriesPage() {
  const articles = editorialRepository.getArticles();
  const categories = ['All', ...Array.from(new Set(articles.map((a) => a.category)))];
  const [selectedCategory, setSelectedCategory] = useState('All');

  usePageSeo({
    title: 'Editorial Stories & Essays',
    description:
      'Long-form food journalism, chef interviews, regional ingredient dispatches, and photography essays from Saffron & Ash.',
  });

  const filtered =
    selectedCategory === 'All'
      ? articles
      : articles.filter((a) => a.category === selectedCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Editorial Stories' }]} />

      <div className="flex flex-col gap-6 border-b border-[#e2ded4] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
            The Journal
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
            Editorial Stories &amp; Dispatches
          </h1>
          <p className="mt-3 max-w-2xl text-base text-[#5c5850]">
            Essays, kitchen conversations, and seasonal field notes examining how ingredients travel
            and how regional cooks keep craft alive.
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5 bg-[#f1efe9] p-1">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-[#161614] text-white'
                  : 'text-[#5c5850] hover:text-[#161614]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((article) => (
          <StoryCard key={article.id} article={article} />
        ))}
      </div>
    </div>
  );
}
