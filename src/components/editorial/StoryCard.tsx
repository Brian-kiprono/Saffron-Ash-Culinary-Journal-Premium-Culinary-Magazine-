import { Link } from 'react-router-dom';
import { EditorialMedia } from '@/src/components/shared/EditorialMedia';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import type { Article } from '@/src/types/editorial';

interface StoryCardProps {
  article: Article;
  variant?: 'standard' | 'compact';
}

export function StoryCard({ article, variant = 'standard' }: StoryCardProps) {
  const author = editorialRepository.getChefById(article.authorId);

  if (variant === 'compact') {
    return (
      <article className="border-b border-[#e2ded4] py-4 first:pt-0 last:border-b-0">
        <div className="flex items-center gap-2 text-xs text-[#5c5850]">
          <span className="font-medium text-[#14532d]">{article.category}</span>
          <span aria-hidden="true">·</span>
          <span>{article.readingTimeMinutes} min read</span>
        </div>
        <h3 className="mt-1 font-editorial text-xl font-semibold leading-snug text-[#161614]">
          <Link to={`/stories/${article.slug}`} className="hover:text-[#14532d]">
            {article.title}
          </Link>
        </h3>
        {author && (
          <p className="mt-1 text-xs text-[#6d675d]">By {author.name}</p>
        )}
      </article>
    );
  }

  return (
    <article className="group flex flex-col">
      <Link to={`/stories/${article.slug}`} className="block">
        <EditorialMedia
          media={article.heroImage}
          title={article.title}
          subtitle={article.category}
          aspectClass="aspect-[4/3]"
        />
      </Link>
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#5c5850]">
        <span className="font-medium text-[#14532d]">{article.category}</span>
        <span aria-hidden="true">·</span>
        <span>{article.publishedAt}</span>
        <span aria-hidden="true">·</span>
        <span>{article.readingTimeMinutes} min read</span>
      </div>
      <h3 className="mt-1.5 font-editorial text-2xl font-semibold leading-snug text-[#161614]">
        <Link to={`/stories/${article.slug}`} className="hover:text-[#14532d] transition-colors">
          {article.title}
        </Link>
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-[#5c5850] line-clamp-3">
        {article.excerpt}
      </p>
      {author && (
        <p className="mt-3 text-xs text-[#6d675d]">
          By{' '}
          <Link to={`/chefs/${author.slug}`} className="font-medium text-[#161614] hover:underline">
            {author.name}
          </Link>
        </p>
      )}
    </article>
  );
}
