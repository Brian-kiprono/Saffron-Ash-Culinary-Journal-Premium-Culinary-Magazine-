import { useEffect } from 'react';
import { BRAND_CONFIG } from '@/src/lib/config/site';
import type { Article, ChefProfile, Recipe } from '@/src/types/editorial';

interface PageSeoOptions {
  title: string;
  description: string;
  structuredData?: Record<string, unknown> | Array<Record<string, unknown>>;
}

export function usePageSeo({ title, description, structuredData }: PageSeoOptions): void {
  useEffect(() => {
    const fullTitle = title.includes(BRAND_CONFIG.name) ? title : `${title} — ${BRAND_CONFIG.name}`;
    document.title = fullTitle;

    const setMeta = (selector: string, attr: string, value: string) => {
      const el = document.querySelector<HTMLMetaElement>(selector);
      if (el) {
        el.setAttribute(attr, value);
      }
    };

    setMeta('meta[name="description"]', 'content', description);
    setMeta('meta[property="og:title"]', 'content', fullTitle);
    setMeta('meta[property="og:description"]', 'content', description);
    setMeta('meta[name="twitter:title"]', 'content', fullTitle);
    setMeta('meta[name="twitter:description"]', 'content', description);

    const existingCanonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;
    if (existingCanonical) {
      existingCanonical.href = canonicalUrl;
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = canonicalUrl;
      document.head.appendChild(link);
    }

    const scriptId = 'saffron-ash-structured-data';
    const existingScript = document.getElementById(scriptId);
    if (existingScript) {
      existingScript.remove();
    }

    if (structuredData) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      script.textContent = JSON.stringify(structuredData);
      document.head.appendChild(script);
    }

    return () => {
      const cleanup = document.getElementById(scriptId);
      if (cleanup) cleanup.remove();
    };
  }, [title, description, structuredData]);
}

export function buildRecipeJsonLd(recipe: Recipe, authorName: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: recipe.title,
    description: recipe.description,
    author: {
      '@type': 'Person',
      name: authorName,
    },
    datePublished: recipe.publishedAt,
    prepTime: `PT${recipe.prepTimeMinutes}M`,
    cookTime: `PT${recipe.cookTimeMinutes}M`,
    totalTime: `PT${recipe.totalTimeMinutes}M`,
    recipeYield: `${recipe.servings} ${recipe.servingLabel}`,
    recipeCategory: recipe.mealType,
    recipeCuisine: recipe.cuisineName,
    recipeIngredient: recipe.ingredients.map((ing) =>
      [ing.metricQuantity ?? '', ing.metricUnit, ing.name].filter(Boolean).join(' '),
    ),
    recipeInstructions: recipe.steps.map((step) => ({
      '@type': 'HowToStep',
      name: step.title,
      text: step.instruction,
    })),
  };
}

export function buildArticleJsonLd(article: Article, authorName: string): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt ?? article.publishedAt,
    author: {
      '@type': 'Person',
      name: authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: BRAND_CONFIG.name,
    },
    articleSection: article.category,
  };
}

export function buildChefJsonLd(chef: ChefProfile): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: chef.name,
    jobTitle: chef.role,
    description: chef.biography,
    homeLocation: chef.city,
  };
}

export function buildBreadcrumbJsonLd(
  items: Array<{ name: string; path: string }>,
): Record<string, unknown> {
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${origin}${item.path}`,
    })),
  };
}
