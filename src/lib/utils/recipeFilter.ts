import type { CookingMethod, DifficultyLevel, Recipe, RecipeCategory, SeasonTag } from '@/src/types/editorial';

export type RecipeSortOption = 'popular' | 'newest' | 'quickest' | 'alphabetical';

export interface RecipeFilterState {
  query: string;
  category: RecipeCategory | 'all';
  cuisine: string;
  difficulty: DifficultyLevel | 'all';
  dietary: string;
  mealType: string;
  cookingMethod: CookingMethod | 'all';
  season: SeasonTag | 'all';
  maxMinutes: number | null;
  sort: RecipeSortOption;
}

export const DEFAULT_RECIPE_FILTERS: RecipeFilterState = {
  query: '',
  category: 'all',
  cuisine: 'all',
  difficulty: 'all',
  dietary: 'all',
  mealType: 'all',
  cookingMethod: 'all',
  season: 'all',
  maxMinutes: null,
  sort: 'popular',
};

export function filterAndSortRecipes(recipes: Recipe[], state: RecipeFilterState): Recipe[] {
  const q = state.query.trim().toLowerCase();

  const filtered = recipes.filter((recipe) => {
    if (recipe.status !== 'published') return false;

    if (state.category !== 'all' && !recipe.categories.includes(state.category)) {
      return false;
    }
    if (state.cuisine !== 'all' && recipe.cuisineSlug !== state.cuisine) {
      return false;
    }
    if (state.difficulty !== 'all' && recipe.difficulty !== state.difficulty) {
      return false;
    }
    if (state.dietary !== 'all') {
      const hasDietary = recipe.dietaryTags.some(
        (tag) => tag.toLowerCase() === state.dietary.toLowerCase(),
      );
      if (!hasDietary) return false;
    }
    if (state.mealType !== 'all' && recipe.mealType !== state.mealType) {
      return false;
    }
    if (state.cookingMethod !== 'all' && recipe.cookingMethod !== state.cookingMethod) {
      return false;
    }
    if (state.season !== 'all' && recipe.season !== state.season) {
      return false;
    }
    if (state.maxMinutes !== null && recipe.totalTimeMinutes > state.maxMinutes) {
      return false;
    }

    if (q.length > 0) {
      const searchableParts = [
        recipe.title,
        recipe.subtitle,
        recipe.description,
        recipe.cuisineName,
        recipe.mealType,
        recipe.cookingMethod,
        ...recipe.categories,
        ...recipe.dietaryTags,
        ...recipe.ingredients.map((i) => i.name),
      ];
      const combined = searchableParts.join(' ').toLowerCase();
      if (!combined.includes(q)) {
        return false;
      }
    }

    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (state.sort) {
      case 'newest':
        return new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime();
      case 'quickest':
        return a.totalTimeMinutes - b.totalTimeMinutes;
      case 'alphabetical':
        return a.title.localeCompare(b.title);
      case 'popular':
      default:
        return b.popularityScore - a.popularityScore;
    }
  });
}

export function filtersToSearchParams(state: RecipeFilterState): URLSearchParams {
  const params = new URLSearchParams();
  if (state.query.trim()) params.set('q', state.query.trim());
  if (state.category !== 'all') params.set('category', state.category);
  if (state.cuisine !== 'all') params.set('cuisine', state.cuisine);
  if (state.difficulty !== 'all') params.set('difficulty', state.difficulty);
  if (state.dietary !== 'all') params.set('dietary', state.dietary);
  if (state.mealType !== 'all') params.set('meal', state.mealType);
  if (state.cookingMethod !== 'all') params.set('method', state.cookingMethod);
  if (state.season !== 'all') params.set('season', state.season);
  if (state.maxMinutes !== null) params.set('maxTime', String(state.maxMinutes));
  if (state.sort !== 'popular') params.set('sort', state.sort);
  return params;
}

export function searchParamsToFilters(params: URLSearchParams): RecipeFilterState {
  const maxTimeRaw = params.get('maxTime');
  const parsedTime = maxTimeRaw ? Number.parseInt(maxTimeRaw, 10) : NaN;
  const sortRaw = params.get('sort') as RecipeSortOption | null;

  return {
    query: params.get('q') ?? '',
    category: (params.get('category') as RecipeFilterState['category']) ?? 'all',
    cuisine: params.get('cuisine') ?? 'all',
    difficulty: (params.get('difficulty') as RecipeFilterState['difficulty']) ?? 'all',
    dietary: params.get('dietary') ?? 'all',
    mealType: params.get('meal') ?? 'all',
    cookingMethod: (params.get('method') as RecipeFilterState['cookingMethod']) ?? 'all',
    season: (params.get('season') as RecipeFilterState['season']) ?? 'all',
    maxMinutes: Number.isFinite(parsedTime) && parsedTime > 0 ? parsedTime : null,
    sort:
      sortRaw && ['popular', 'newest', 'quickest', 'alphabetical'].includes(sortRaw)
        ? sortRaw
        : 'popular',
  };
}
