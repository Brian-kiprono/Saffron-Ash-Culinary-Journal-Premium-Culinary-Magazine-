import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, ShoppingBag, Trash2 } from 'lucide-react';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { useReader } from '@/src/context/ReaderContext';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { EmptyState } from '@/src/components/shared/EmptyState';
import { EditorialMedia } from '@/src/components/shared/EditorialMedia';
import type { SavedRecipeRecord } from '@/src/types/editorial';

const COLLECTIONS: Array<SavedRecipeRecord['collection'] | 'All'> = [
  'All',
  'Favorites',
  'East African Table',
  'Weeknight',
  'Weekend Projects',
];

export function SavedRecipesPage() {
  const { savedRecipes, toggleSaveRecipe, updateSavedCollection, authUser, shoppingList } = useReader();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCollection, setSelectedCollection] =
    useState<SavedRecipeRecord['collection'] | 'All'>('All');

  usePageSeo({
    title: 'Saved Recipes — Recipe Box',
    description: 'Your personal saved recipe collection and kitchen bookmarks on Saffron & Ash.',
  });

  const resolvedSaved = useMemo(() => {
    return savedRecipes
      .map((record) => ({
        record,
        recipe: editorialRepository.getRecipeBySlug(record.slug),
      }))
      .filter((item): item is { record: SavedRecipeRecord; recipe: NonNullable<typeof item.recipe> } =>
        Boolean(item.recipe),
      )
      .filter(({ record, recipe }) => {
        if (selectedCollection !== 'All' && record.collection !== selectedCollection) {
          return false;
        }
        const q = searchQuery.trim().toLowerCase();
        if (!q) return true;
        return (
          recipe.title.toLowerCase().includes(q) ||
          recipe.cuisineName.toLowerCase().includes(q) ||
          recipe.ingredients.some((i) => i.name.toLowerCase().includes(q))
        );
      });
  }, [savedRecipes, searchQuery, selectedCollection]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Recipe Box' }]} />

      <div className="flex flex-col gap-5 border-b border-[#e2ded4] pb-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
            Personal Archive
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
            Saved Recipes
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#5c5850]">
            {authUser
              ? `Signed in as ${authUser.displayName}.`
              : 'Local Guest Mode: your saved recipes are stored directly in this browser. Connect Supabase Auth in Account & Sync when you want cross-device cloud sync.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <Link
            to="/shopping-list"
            className="inline-flex items-center gap-2 border border-[#161614] bg-white px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#161614] hover:bg-[#161614] hover:text-white"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span>Shopping List ({shoppingList.filter((i) => !i.checked).length})</span>
          </Link>
          <Link
            to="/account"
            className="border border-[#d6d0c4] bg-white px-4 py-2 text-xs font-medium text-[#161614] hover:border-[#161614]"
          >
            {authUser ? 'Account Settings' : 'Account & Cloud Sync'}
          </Link>
        </div>
      </div>

      {/* Filter & Search Bar */}
      {savedRecipes.length > 0 && (
        <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-1.5 bg-[#f1efe9] p-1">
            {COLLECTIONS.map((col) => (
              <button
                key={col}
                type="button"
                onClick={() => setSelectedCollection(col)}
                className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                  selectedCollection === col
                    ? 'bg-[#161614] text-white'
                    : 'text-[#5c5850] hover:text-[#161614]'
                }`}
              >
                {col}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-72">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6d675d]" />
            <input
              type="search"
              aria-label="Search saved recipes"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search saved recipes..."
              className="w-full border border-[#d6d0c4] bg-white py-2 pl-9 pr-3 text-sm"
            />
          </div>
        </div>
      )}

      <div className="mt-8">
        {savedRecipes.length === 0 ? (
          <EmptyState
            title="Your Recipe Box is empty"
            description="Bookmark recipes from any dish card or recipe page to build your personal cooking archive."
            actionLabel="Discover Recipes"
            actionTo="/recipes"
          />
        ) : resolvedSaved.length === 0 ? (
          <EmptyState
            title="No saved recipes match this filter"
            description="Clear your collection tab or search term to see your saved dishes."
            actionLabel="Show All Saved"
            onAction={() => {
              setSelectedCollection('All');
              setSearchQuery('');
            }}
          />
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {resolvedSaved.map(({ record, recipe }) => (
              <article key={recipe.id} className="flex flex-col border border-[#e2ded4] bg-white p-4">
                <Link to={`/recipes/${recipe.slug}`} className="group block">
                  <EditorialMedia
                    media={recipe.image}
                    title={recipe.title}
                    subtitle={recipe.cuisineName}
                    aspectClass="aspect-[4/3]"
                  />
                </Link>
                <div className="mt-4 flex-1">
                  <p className="text-xs text-[#5c5850]">
                    {recipe.cuisineName} · {recipe.totalTimeMinutes} min
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl font-semibold text-[#161614]">
                    <Link to={`/recipes/${recipe.slug}`} className="hover:text-[#14532d]">
                      {recipe.title}
                    </Link>
                  </h2>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#efece4] pt-3">
                  <label className="sr-only" htmlFor={`collection-${recipe.id}`}>
                    Collection for {recipe.title}
                  </label>
                  <select
                    id={`collection-${recipe.id}`}
                    value={record.collection}
                    onChange={(e) =>
                      updateSavedCollection(
                        recipe.id,
                        e.target.value as SavedRecipeRecord['collection'],
                      )
                    }
                    className="border border-[#d6d0c4] bg-[#faf9f6] px-2.5 py-1.5 text-xs text-[#161614]"
                  >
                    <option value="Favorites">Favorites</option>
                    <option value="East African Table">East African Table</option>
                    <option value="Weeknight">Weeknight</option>
                    <option value="Weekend Projects">Weekend Projects</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => toggleSaveRecipe(recipe.id, recipe.slug)}
                    aria-label={`Remove ${recipe.title} from saved`}
                    className="inline-flex items-center gap-1 text-xs text-[#6d675d] hover:text-[#991b1b]"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    <span>Remove</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
