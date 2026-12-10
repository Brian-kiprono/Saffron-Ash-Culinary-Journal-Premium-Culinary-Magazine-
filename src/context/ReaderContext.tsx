import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  loadSavedRecipes,
  loadShoppingList,
  mergeIngredientsIntoList,
  persistSavedRecipes,
  persistShoppingList,
} from '@/src/lib/services/storageService';
import { getCurrentAuthUser, signOutWithSupabase } from '@/src/lib/services/authService';
import type {
  AuthUser,
  GroceryAisle,
  MeasurementSystem,
  SavedRecipeRecord,
  ShoppingListItem,
} from '@/src/types/editorial';

interface ReaderContextValue {
  savedRecipes: SavedRecipeRecord[];
  isRecipeSaved: (recipeId: string) => boolean;
  toggleSaveRecipe: (
    recipeId: string,
    slug: string,
    collection?: SavedRecipeRecord['collection'],
  ) => void;
  updateSavedCollection: (recipeId: string, collection: SavedRecipeRecord['collection']) => void;
  shoppingList: ShoppingListItem[];
  addIngredientsToList: (
    items: Array<{
      name: string;
      quantity: number | null;
      unit: string;
      aisle: GroceryAisle;
      recipeSlug: string;
      recipeTitle: string;
    }>,
  ) => { addedCount: number; mergedCount: number };
  addCustomShoppingItem: (item: {
    name: string;
    quantity: number | null;
    unit: string;
    aisle: GroceryAisle;
  }) => void;
  toggleShoppingItem: (id: string) => void;
  updateShoppingItemQuantity: (id: string, quantity: number | null) => void;
  removeShoppingItem: (id: string) => void;
  clearCompletedShoppingItems: () => void;
  clearAllShoppingItems: () => void;
  measurementSystem: MeasurementSystem;
  setMeasurementSystem: (system: MeasurementSystem) => void;
  authUser: AuthUser | null;
  refreshAuthUser: () => Promise<void>;
  signOut: () => Promise<void>;
  toastMessage: string | null;
  showToast: (message: string) => void;
}

const ReaderContext = createContext<ReaderContextValue | null>(null);

const SYSTEM_PREF_KEY = 'saffron_ash_measurement_system_v1';

export function ReaderProvider({ children }: { children: React.ReactNode }) {
  const [savedRecipes, setSavedRecipes] = useState<SavedRecipeRecord[]>(() => loadSavedRecipes());
  const [shoppingList, setShoppingList] = useState<ShoppingListItem[]>(() => loadShoppingList());
  const [measurementSystem, setMeasurementSystemState] = useState<MeasurementSystem>(() => {
    if (typeof window === 'undefined') return 'metric';
    const stored = window.localStorage.getItem(SYSTEM_PREF_KEY);
    return stored === 'imperial' ? 'imperial' : 'metric';
  });
  const [authUser, setAuthUser] = useState<AuthUser | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
  }, []);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 3200);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const refreshAuthUser = useCallback(async () => {
    const user = await getCurrentAuthUser();
    setAuthUser(user);
  }, []);

  useEffect(() => {
    void refreshAuthUser();
  }, [refreshAuthUser]);

  const setMeasurementSystem = useCallback((system: MeasurementSystem) => {
    setMeasurementSystemState(system);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(SYSTEM_PREF_KEY, system);
    }
  }, []);

  const isRecipeSaved = useCallback(
    (recipeId: string) => savedRecipes.some((entry) => entry.recipeId === recipeId),
    [savedRecipes],
  );

  const toggleSaveRecipe = useCallback(
    (
      recipeId: string,
      slug: string,
      collection: SavedRecipeRecord['collection'] = 'Favorites',
    ) => {
      setSavedRecipes((prev) => {
        const exists = prev.some((entry) => entry.recipeId === recipeId);
        const next = exists
          ? prev.filter((entry) => entry.recipeId !== recipeId)
          : [{ recipeId, slug, savedAt: new Date().toISOString(), collection }, ...prev];
        persistSavedRecipes(next);
        showToast(exists ? 'Removed from Recipe Box' : 'Saved to Recipe Box');
        return next;
      });
    },
    [showToast],
  );

  const updateSavedCollection = useCallback(
    (recipeId: string, collection: SavedRecipeRecord['collection']) => {
      setSavedRecipes((prev) => {
        const next = prev.map((entry) =>
          entry.recipeId === recipeId ? { ...entry, collection } : entry,
        );
        persistSavedRecipes(next);
        return next;
      });
    },
    [],
  );

  const addIngredientsToList = useCallback(
    (
      items: Array<{
        name: string;
        quantity: number | null;
        unit: string;
        aisle: GroceryAisle;
        recipeSlug: string;
        recipeTitle: string;
      }>,
    ) => {
      let summary = { addedCount: 0, mergedCount: 0 };
      setShoppingList((prev) => {
        const result = mergeIngredientsIntoList(prev, items);
        summary = { addedCount: result.addedCount, mergedCount: result.mergedCount };
        persistShoppingList(result.nextList);
        return result.nextList;
      });
      showToast(`Added ${items.length} item${items.length === 1 ? '' : 's'} to Shopping List`);
      return summary;
    },
    [showToast],
  );

  const addCustomShoppingItem = useCallback(
    (item: { name: string; quantity: number | null; unit: string; aisle: GroceryAisle }) => {
      setShoppingList((prev) => {
        const next: ShoppingListItem[] = [
          {
            id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            name: item.name,
            quantity: item.quantity,
            unit: item.unit,
            aisle: item.aisle,
            checked: false,
          },
          ...prev,
        ];
        persistShoppingList(next);
        return next;
      });
      showToast(`Added "${item.name}" to Shopping List`);
    },
    [showToast],
  );

  const toggleShoppingItem = useCallback((id: string) => {
    setShoppingList((prev) => {
      const next = prev.map((item) =>
        item.id === id ? { ...item, checked: !item.checked } : item,
      );
      persistShoppingList(next);
      return next;
    });
  }, []);

  const updateShoppingItemQuantity = useCallback((id: string, quantity: number | null) => {
    setShoppingList((prev) => {
      const next = prev.map((item) => (item.id === id ? { ...item, quantity } : item));
      persistShoppingList(next);
      return next;
    });
  }, []);

  const removeShoppingItem = useCallback((id: string) => {
    setShoppingList((prev) => {
      const next = prev.filter((item) => item.id !== id);
      persistShoppingList(next);
      return next;
    });
  }, []);

  const clearCompletedShoppingItems = useCallback(() => {
    setShoppingList((prev) => {
      const next = prev.filter((item) => !item.checked);
      persistShoppingList(next);
      return next;
    });
    showToast('Cleared checked items');
  }, [showToast]);

  const clearAllShoppingItems = useCallback(() => {
    setShoppingList([]);
    persistShoppingList([]);
    showToast('Shopping list cleared');
  }, [showToast]);

  const signOut = useCallback(async () => {
    await signOutWithSupabase();
    setAuthUser(null);
    showToast('Signed out');
  }, [showToast]);

  return (
    <ReaderContext.Provider
      value={{
        savedRecipes,
        isRecipeSaved,
        toggleSaveRecipe,
        updateSavedCollection,
        shoppingList,
        addIngredientsToList,
        addCustomShoppingItem,
        toggleShoppingItem,
        updateShoppingItemQuantity,
        removeShoppingItem,
        clearCompletedShoppingItems,
        clearAllShoppingItems,
        measurementSystem,
        setMeasurementSystem,
        authUser,
        refreshAuthUser,
        signOut,
        toastMessage,
        showToast,
      }}
    >
      {children}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 border border-stone-700 bg-stone-900 px-4 py-2.5 text-sm text-stone-50 shadow-lg no-print"
        >
          {toastMessage}
        </div>
      )}
    </ReaderContext.Provider>
  );
}

export function useReader(): ReaderContextValue {
  const ctx = useContext(ReaderContext);
  if (!ctx) {
    throw new Error('useReader must be used inside ReaderProvider');
  }
  return ctx;
}
