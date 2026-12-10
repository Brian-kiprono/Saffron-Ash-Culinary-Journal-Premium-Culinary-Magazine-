import { Search, X } from 'lucide-react';
import { CATEGORY_DEFINITIONS } from '@/src/lib/config/site';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import type { RecipeFilterState, RecipeSortOption } from '@/src/lib/utils/recipeFilter';
import type { CookingMethod, DifficultyLevel, SeasonTag } from '@/src/types/editorial';

interface RecipeFiltersProps {
  filters: RecipeFilterState;
  searchInput: string;
  onSearchInputChange: (val: string) => void;
  onUpdateFilter: <K extends keyof RecipeFilterState>(key: K, value: RecipeFilterState[K]) => void;
  onReset: () => void;
  resultCount: number;
  hideCategoryFilter?: boolean;
}

const COOKING_METHODS: CookingMethod[] = [
  'Braising',
  'Grilling & Hearth',
  'Roasting',
  'Baking',
  'Sautéing',
  'Simmering',
  'No-Cook',
];

const DIFFICULTIES: DifficultyLevel[] = ['Easy', 'Moderate', 'Project'];
const SEASONS: SeasonTag[] = ['Spring', 'Summer', 'Autumn', 'Winter', 'Year-Round'];
const DIETARY_OPTIONS = ['Vegan', 'Vegetarian', 'Dairy-Free', 'Gluten-Free'];
const MEAL_TYPES = ['Breakfast', 'Lunch', 'Dinner', 'Dessert', 'Snack & Drink'];

export function RecipeFilters({
  filters,
  searchInput,
  onSearchInputChange,
  onUpdateFilter,
  onReset,
  resultCount,
  hideCategoryFilter = false,
}: RecipeFiltersProps) {
  const cuisines = editorialRepository.getCuisines();

  const hasActiveFilters =
    filters.query !== '' ||
    (!hideCategoryFilter && filters.category !== 'all') ||
    filters.cuisine !== 'all' ||
    filters.difficulty !== 'all' ||
    filters.dietary !== 'all' ||
    filters.mealType !== 'all' ||
    filters.cookingMethod !== 'all' ||
    filters.season !== 'all' ||
    filters.maxMinutes !== null;

  return (
    <section aria-label="Recipe discovery filters" className="border-y border-[#eae6dd] bg-[#fcfbf8] py-6">
      <div className="space-y-4">
        {/* Search & Sort Row */}
        <div className="grid gap-3 md:grid-cols-12">
          <div className="relative md:col-span-8">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d675d]" />
            <label htmlFor="recipe-search-input" className="sr-only">
              Search recipes by dish, ingredient, cuisine, or technique
            </label>
            <input
              id="recipe-search-input"
              type="search"
              value={searchInput}
              onChange={(e) => onSearchInputChange(e.target.value)}
              placeholder="Search recipes, ingredients (e.g. cardamom, miso, sukuma), or cuisines..."
              className="w-full border border-[#d6d0c4] bg-white py-2.5 pl-10 pr-9 text-sm text-[#161614] placeholder:text-[#8c857b]"
            />
            {searchInput && (
              <button
                type="button"
                aria-label="Clear search text"
                onClick={() => onSearchInputChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6d675d] hover:text-[#161614]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="md:col-span-4">
            <label htmlFor="recipe-sort" className="sr-only">
              Sort recipes
            </label>
            <select
              id="recipe-sort"
              value={filters.sort}
              onChange={(e) => onUpdateFilter('sort', e.target.value as RecipeSortOption)}
              className="w-full border border-[#d6d0c4] bg-white px-3.5 py-2.5 text-sm text-[#161614]"
            >
              <option value="popular">Sort: Editorial Favorites</option>
              <option value="newest">Sort: Newest Published</option>
              <option value="quickest">Sort: Quickest First</option>
              <option value="alphabetical">Sort: A to Z</option>
            </select>
          </div>
        </div>

        {/* Multi-Filter Select Grid */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {!hideCategoryFilter && (
            <select
              aria-label="Filter by category"
              value={filters.category}
              onChange={(e) =>
                onUpdateFilter('category', e.target.value as RecipeFilterState['category'])
              }
              className="border border-[#d6d0c4] bg-white px-2.5 py-2 text-xs text-[#161614]"
            >
              <option value="all">All Categories</option>
              {CATEGORY_DEFINITIONS.map((cat) => (
                <option key={cat.slug} value={cat.slug}>
                  {cat.label}
                </option>
              ))}
            </select>
          )}

          <select
            aria-label="Filter by cuisine"
            value={filters.cuisine}
            onChange={(e) => onUpdateFilter('cuisine', e.target.value)}
            className="border border-[#d6d0c4] bg-white px-2.5 py-2 text-xs text-[#161614]"
          >
            <option value="all">All Cuisines</option>
            {cuisines.map((c) => (
              <option key={c.slug} value={c.slug}>
                {c.name}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by dietary preference"
            value={filters.dietary}
            onChange={(e) => onUpdateFilter('dietary', e.target.value)}
            className="border border-[#d6d0c4] bg-white px-2.5 py-2 text-xs text-[#161614]"
          >
            <option value="all">All Dietary</option>
            {DIETARY_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by meal type"
            value={filters.mealType}
            onChange={(e) => onUpdateFilter('mealType', e.target.value)}
            className="border border-[#d6d0c4] bg-white px-2.5 py-2 text-xs text-[#161614]"
          >
            <option value="all">All Meal Types</option>
            {MEAL_TYPES.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by preparation time"
            value={filters.maxMinutes === null ? 'all' : String(filters.maxMinutes)}
            onChange={(e) =>
              onUpdateFilter('maxMinutes', e.target.value === 'all' ? null : Number(e.target.value))
            }
            className="border border-[#d6d0c4] bg-white px-2.5 py-2 text-xs text-[#161614]"
          >
            <option value="all">Any Time</option>
            <option value="25">25 min or less</option>
            <option value="35">35 min or less</option>
            <option value="60">1 hour or less</option>
          </select>

          <select
            aria-label="Filter by difficulty"
            value={filters.difficulty}
            onChange={(e) =>
              onUpdateFilter('difficulty', e.target.value as RecipeFilterState['difficulty'])
            }
            className="border border-[#d6d0c4] bg-white px-2.5 py-2 text-xs text-[#161614]"
          >
            <option value="all">Any Difficulty</option>
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by cooking method"
            value={filters.cookingMethod}
            onChange={(e) =>
              onUpdateFilter('cookingMethod', e.target.value as RecipeFilterState['cookingMethod'])
            }
            className="border border-[#d6d0c4] bg-white px-2.5 py-2 text-xs text-[#161614]"
          >
            <option value="all">Any Method</option>
            {COOKING_METHODS.map((method) => (
              <option key={method} value={method}>
                {method}
              </option>
            ))}
          </select>

          <select
            aria-label="Filter by season"
            value={filters.season}
            onChange={(e) => onUpdateFilter('season', e.target.value as RecipeFilterState['season'])}
            className="border border-[#d6d0c4] bg-white px-2.5 py-2 text-xs text-[#161614]"
          >
            <option value="all">All Seasons</option>
            {SEASONS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[#5c5850]">
          <p className="tabular-nums">
            Showing <span className="font-semibold text-[#161614]">{resultCount}</span>{' '}
            {resultCount === 1 ? 'recipe' : 'recipes'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={onReset}
              className="font-medium text-[#14532d] underline hover:text-[#161614]"
            >
              Reset all filters
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
