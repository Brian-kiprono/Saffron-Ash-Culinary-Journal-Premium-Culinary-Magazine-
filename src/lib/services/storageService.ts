import type { GroceryAisle, SavedRecipeRecord, ShoppingListItem } from '@/src/types/editorial';

const SAVED_KEY = 'saffron_ash_saved_recipes_v1';
const SHOPPING_KEY = 'saffron_ash_shopping_list_v1';
const NEWSLETTER_DEMO_KEY = 'saffron_ash_newsletter_demo_v1';
const COOKING_PROGRESS_KEY = 'saffron_ash_cooking_step_v1';

function safeParse<T>(raw: string | null, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function loadSavedRecipes(): SavedRecipeRecord[] {
  if (typeof window === 'undefined') return [];
  return safeParse<SavedRecipeRecord[]>(window.localStorage.getItem(SAVED_KEY), []);
}

export function persistSavedRecipes(records: SavedRecipeRecord[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SAVED_KEY, JSON.stringify(records));
}

export function loadShoppingList(): ShoppingListItem[] {
  if (typeof window === 'undefined') return [];
  return safeParse<ShoppingListItem[]>(window.localStorage.getItem(SHOPPING_KEY), []);
}

export function persistShoppingList(items: ShoppingListItem[]): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SHOPPING_KEY, JSON.stringify(items));
}

/**
 * Merges incoming recipe ingredients into an existing shopping list safely:
 * only sums quantities when BOTH normalized ingredient name AND normalized unit match,
 * avoiding blind conversion of incompatible units or ingredient preparations.
 */
export function mergeIngredientsIntoList(
  existing: ShoppingListItem[],
  incoming: Array<{
    name: string;
    quantity: number | null;
    unit: string;
    aisle: GroceryAisle;
    recipeSlug: string;
    recipeTitle: string;
  }>,
): { nextList: ShoppingListItem[]; addedCount: number; mergedCount: number } {
  const nextList = [...existing];
  let addedCount = 0;
  let mergedCount = 0;

  for (const item of incoming) {
    const normName = item.name.trim().toLowerCase();
    const normUnit = item.unit.trim().toLowerCase();

    const matchIndex = nextList.findIndex(
      (existingItem) =>
        !existingItem.checked &&
        existingItem.name.trim().toLowerCase() === normName &&
        existingItem.unit.trim().toLowerCase() === normUnit,
    );

    if (matchIndex >= 0 && item.quantity !== null && nextList[matchIndex].quantity !== null) {
      const current = nextList[matchIndex];
      nextList[matchIndex] = {
        ...current,
        quantity: Math.round(((current.quantity ?? 0) + item.quantity) * 100) / 100,
        note:
          current.recipeTitle && current.recipeTitle !== item.recipeTitle
            ? `Combined from ${current.recipeTitle} & ${item.recipeTitle}`
            : current.note,
      };
      mergedCount += 1;
    } else {
      nextList.push({
        id: `item-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        name: item.name,
        quantity: item.quantity,
        unit: item.unit,
        aisle: item.aisle,
        checked: false,
        recipeSlug: item.recipeSlug,
        recipeTitle: item.recipeTitle,
      });
      addedCount += 1;
    }
  }

  return { nextList, addedCount, mergedCount };
}

export function loadLocalNewsletterState(): {
  email: string;
  frequency: string;
  subscribedAt: string;
} | null {
  if (typeof window === 'undefined') return null;
  return safeParse(window.localStorage.getItem(NEWSLETTER_DEMO_KEY), null);
}

export function saveLocalNewsletterState(entry: {
  email: string;
  frequency: string;
  subscribedAt: string;
}): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(NEWSLETTER_DEMO_KEY, JSON.stringify(entry));
}

export function loadCookingStepProgress(recipeSlug: string): number {
  if (typeof window === 'undefined') return 0;
  const map = safeParse<Record<string, number>>(window.localStorage.getItem(COOKING_PROGRESS_KEY), {});
  return typeof map[recipeSlug] === 'number' ? map[recipeSlug] : 0;
}

export function saveCookingStepProgress(recipeSlug: string, stepIndex: number): void {
  if (typeof window === 'undefined') return;
  const map = safeParse<Record<string, number>>(window.localStorage.getItem(COOKING_PROGRESS_KEY), {});
  map[recipeSlug] = stepIndex;
  window.localStorage.setItem(COOKING_PROGRESS_KEY, JSON.stringify(map));
}
