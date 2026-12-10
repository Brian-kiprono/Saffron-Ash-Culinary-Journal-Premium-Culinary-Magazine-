import { useEffect, useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { CATEGORY_DEFINITIONS } from '@/src/lib/config/site';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import {
  DEFAULT_RECIPE_FILTERS,
  filterAndSortRecipes,
  filtersToSearchParams,
  searchParamsToFilters,
  type RecipeFilterState,
} from '@/src/lib/utils/recipeFilter';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { EmptyState } from '@/src/components/shared/EmptyState';
import { RecipeCard } from '@/src/components/recipes/RecipeCard';
import { RecipeFilters } from '@/src/components/recipes/RecipeFilters';
import type { RecipeCategory } from '@/src/types/editorial';

interface RecipesPageProps {
  forcedCategory?: RecipeCategory;
  isSearchPage?: boolean;
}

export function RecipesPage({ forcedCategory, isSearchPage = false }: RecipesPageProps) {
  const params = useParams<{ category?: string }>();
  const activeCategorySlug = forcedCategory ?? (params.category as RecipeCategory | undefined);
  const categoryInfo = CATEGORY_DEFINITIONS.find((c) => c.slug === activeCategorySlug);

  const [searchParams, setSearchParams] = useSearchParams();
  const [filters, setFilters] = useState<RecipeFilterState>(() => {
    const parsed = searchParamsToFilters(searchParams);
    return activeCategorySlug ? { ...parsed, category: activeCategorySlug } : parsed;
  });
  const [searchInput, setSearchInput] = useState(filters.query);

  // Sync when navigating between dedicated category routes (e.g. /breakfast -> /dinner)
  useEffect(() => {
    const parsed = searchParamsToFilters(searchParams);
    const nextFilters = activeCategorySlug ? { ...parsed, category: activeCategorySlug } : parsed;
    setFilters(nextFilters);
    setSearchInput(nextFilters.query);
  }, [activeCategorySlug, searchParams]);

  // Debounce search text into filter state & URL query params
  useEffect(() => {
    const timer = window.setTimeout(() => {
      setFilters((prev) => {
        if (prev.query === searchInput) return prev;
        const next = { ...prev, query: searchInput };
        const nextParams = filtersToSearchParams(next);
        if (activeCategorySlug) nextParams.delete('category');
        setSearchParams(nextParams, { replace: true });
        return next;
      });
    }, 220);
    return () => window.clearTimeout(timer);
  }, [searchInput, activeCategorySlug, setSearchParams]);

  function updateFilter<K extends keyof RecipeFilterState>(key: K, value: RecipeFilterState[K]) {
    setFilters((prev) => {
      const next = { ...prev, [key]: value };
      const nextParams = filtersToSearchParams(next);
      if (activeCategorySlug) nextParams.delete('category');
      setSearchParams(nextParams, { replace: true });
      return next;
    });
  }

  function resetAllFilters() {
    const resetState: RecipeFilterState = activeCategorySlug
      ? { ...DEFAULT_RECIPE_FILTERS, category: activeCategorySlug }
      : DEFAULT_RECIPE_FILTERS;
    setSearchInput('');
    setFilters(resetState);
    setSearchParams(new URLSearchParams(), { replace: true });
  }

  const allRecipes = editorialRepository.getRecipes();
  const matchingRecipes = useMemo(
    () => filterAndSortRecipes(allRecipes, filters),
    [allRecipes, filters],
  );

  const pageTitle = categoryInfo
    ? `${categoryInfo.label} Recipes`
    : isSearchPage
      ? 'Search Recipes & Ingredients'
      : 'Recipe Discovery Index';

  const pageDescription = categoryInfo
    ? categoryInfo.shortDescription
    : 'Search and filter tested recipes by ingredient, East African or global cuisine, cooking time, difficulty, and dietary preference.';

  usePageSeo({ title: pageTitle, description: pageDescription });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={
          categoryInfo
            ? [{ label: 'Recipes', to: '/recipes' }, { label: categoryInfo.label }]
            : [{ label: isSearchPage ? 'Search' : 'Recipes' }]
        }
      />

      <div className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
            {categoryInfo ? 'Category Archive' : 'Culinary Discovery Engine'}
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
            {pageTitle}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5c5850] sm:text-base">
            {pageDescription}
          </p>
        </div>

        <div className="flex flex-wrap gap-3 text-xs">
          <Link to="/categories" className="border border-[#d6d0c4] bg-white px-3.5 py-2 hover:border-[#161614]">
            All Categories
          </Link>
          <Link to="/cuisines" className="border border-[#d6d0c4] bg-white px-3.5 py-2 hover:border-[#161614]">
            Browse Cuisines
          </Link>
        </div>
      </div>

      {/* Category Strip */}
      <div className="mb-6 flex flex-wrap gap-2">
        <Link
          to="/recipes"
          className={`px-3.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
            !activeCategorySlug
              ? 'border-[#156237] bg-[#156237] text-white'
              : 'border-[#eae6dd] bg-white text-[#635f57] hover:border-[#156237] hover:text-[#1f1e1c]'
          }`}
        >
          All Recipes
        </Link>
        {CATEGORY_DEFINITIONS.map((cat) => (
          <Link
            key={cat.slug}
            to={`/${cat.slug}`}
            className={`px-3.5 py-1.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
              activeCategorySlug === cat.slug
                ? 'border-[#156237] bg-[#156237] text-white'
                : 'border-[#eae6dd] bg-white text-[#635f57] hover:border-[#156237] hover:text-[#1f1e1c]'
            }`}
          >
            {cat.label}
          </Link>
        ))}
      </div>

      <RecipeFilters
        filters={filters}
        searchInput={searchInput}
        onSearchInputChange={setSearchInput}
        onUpdateFilter={updateFilter}
        onReset={resetAllFilters}
        resultCount={matchingRecipes.length}
        hideCategoryFilter={Boolean(activeCategorySlug)}
      />

      <div className="mt-10">
        {matchingRecipes.length === 0 ? (
          <EmptyState
            title="No recipes match your current filters"
            description="Try clearing a dietary tag, increasing the time limit, or searching for a broader ingredient like cardamom, tomato, or beans."
            actionLabel="Reset All Filters"
            onAction={resetAllFilters}
          />
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {matchingRecipes.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
