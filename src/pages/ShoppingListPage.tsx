import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Copy, Plus, Printer, Trash2 } from 'lucide-react';
import { useReader } from '@/src/context/ReaderContext';
import { customShoppingItemSchema } from '@/src/lib/validation/schemas';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { EmptyState } from '@/src/components/shared/EmptyState';
import type { GroceryAisle, ShoppingListItem } from '@/src/types/editorial';

const AISLE_ORDER: GroceryAisle[] = [
  'Produce',
  'Butcher & Seafood',
  'Pantry & Grains',
  'Spices & Aromatics',
  'Dairy & Chilled',
  'Bakery & Oils',
];

export function ShoppingListPage() {
  const {
    shoppingList,
    addCustomShoppingItem,
    toggleShoppingItem,
    updateShoppingItemQuantity,
    removeShoppingItem,
    clearCompletedShoppingItems,
    clearAllShoppingItems,
    showToast,
  } = useReader();

  const [itemName, setItemName] = useState('');
  const [itemQty, setItemQty] = useState('');
  const [itemUnit, setItemUnit] = useState('');
  const [itemAisle, setItemAisle] = useState<GroceryAisle>('Produce');
  const [formError, setFormError] = useState<string | null>(null);

  usePageSeo({
    title: 'Shopping List',
    description:
      'Organize market ingredients by grocery aisle, adjust quantities, check off purchased items, and export or print your list.',
  });

  const groupedItems = useMemo(() => {
    const groups: Record<GroceryAisle, ShoppingListItem[]> = {
      Produce: [],
      'Butcher & Seafood': [],
      'Pantry & Grains': [],
      'Spices & Aromatics': [],
      'Dairy & Chilled': [],
      'Bakery & Oils': [],
    };
    for (const item of shoppingList) {
      groups[item.aisle].push(item);
    }
    return groups;
  }, [shoppingList]);

  function handleAddCustom(e: React.FormEvent) {
    e.preventDefault();
    const numericQty = itemQty.trim() ? Number(itemQty) : null;
    if (itemQty.trim() && (Number.isNaN(numericQty) || (numericQty ?? 0) <= 0)) {
      setFormError('Quantity must be a positive number.');
      return;
    }

    const parsed = customShoppingItemSchema.safeParse({
      name: itemName,
      quantity: numericQty,
      unit: itemUnit,
      aisle: itemAisle,
    });

    if (!parsed.success) {
      setFormError(parsed.error.issues[0]?.message || 'Enter a valid grocery item.');
      return;
    }

    addCustomShoppingItem({
      name: parsed.data.name,
      quantity: parsed.data.quantity,
      unit: parsed.data.unit,
      aisle: parsed.data.aisle,
    });
    setItemName('');
    setItemQty('');
    setItemUnit('');
    setFormError(null);
  }

  async function handleCopyList() {
    const lines: string[] = [];
    for (const aisle of AISLE_ORDER) {
      const items = groupedItems[aisle];
      if (items.length === 0) continue;
      lines.push(`\n${aisle.toUpperCase()}`);
      for (const item of items) {
        const prefix = item.checked ? '[x]' : '[ ]';
        const qty = [item.quantity ?? '', item.unit].filter(Boolean).join(' ');
        lines.push(`${prefix} ${qty ? `${qty} ` : ''}${item.name}`);
      }
    }
    try {
      await navigator.clipboard.writeText(lines.join('\n').trim());
      showToast('Shopping list copied to clipboard');
    } catch {
      showToast('Unable to copy automatically in this browser');
    }
  }

  const completedCount = shoppingList.filter((i) => i.checked).length;

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Shopping List' }]} />

      <div className="flex flex-col gap-5 border-b border-[#e2ded4] pb-6 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
            Market &amp; Pantry Planner
          </p>
          <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
            Shopping List
          </h1>
          <p className="mt-2 text-sm text-[#5c5850]">
            Persisted locally in your browser. Incompatible units from different recipes are kept
            distinct so quantities are never miscalculated.
          </p>
        </div>

        {shoppingList.length > 0 && (
          <div className="flex flex-wrap gap-2 no-print">
            <button
              type="button"
              onClick={handleCopyList}
              className="inline-flex items-center gap-1.5 border border-[#d6d0c4] bg-white px-3.5 py-2 text-xs font-medium text-[#161614] hover:border-[#161614]"
            >
              <Copy className="h-3.5 w-3.5" />
              <span>Copy List</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 border border-[#d6d0c4] bg-white px-3.5 py-2 text-xs font-medium text-[#161614] hover:border-[#161614]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
            {completedCount > 0 && (
              <button
                type="button"
                onClick={clearCompletedShoppingItems}
                className="border border-[#d6d0c4] bg-white px-3.5 py-2 text-xs font-medium text-[#14532d] hover:border-[#14532d]"
              >
                Clear Checked ({completedCount})
              </button>
            )}
            <button
              type="button"
              onClick={clearAllShoppingItems}
              className="border border-[#d6d0c4] bg-white px-3.5 py-2 text-xs font-medium text-[#991b1b] hover:border-[#991b1b]"
            >
              Clear All
            </button>
          </div>
        )}
      </div>

      {/* Add Custom Item Form */}
      <form
        onSubmit={handleAddCustom}
        className="mt-6 border border-[#dcd7cb] bg-white p-5 no-print"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5c5850]">
          Add Custom Market Item
        </p>
        <div className="mt-3 grid gap-3 sm:grid-cols-12">
          <div className="sm:col-span-5">
            <label htmlFor="custom-item-name" className="sr-only">
              Ingredient name
            </label>
            <input
              id="custom-item-name"
              type="text"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="e.g. Fresh coriander bunch"
              className="w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="custom-item-qty" className="sr-only">
              Quantity
            </label>
            <input
              id="custom-item-qty"
              type="number"
              step="any"
              min="0"
              value={itemQty}
              onChange={(e) => setItemQty(e.target.value)}
              placeholder="Qty"
              className="w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm tabular-nums"
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="custom-item-unit" className="sr-only">
              Unit
            </label>
            <input
              id="custom-item-unit"
              type="text"
              value={itemUnit}
              onChange={(e) => setItemUnit(e.target.value)}
              placeholder="g / bunch"
              className="w-full border border-[#d6d0c4] bg-[#faf9f6] px-3 py-2 text-sm"
            />
          </div>
          <div className="sm:col-span-3 flex gap-2">
            <label htmlFor="custom-item-aisle" className="sr-only">
              Grocery aisle
            </label>
            <select
              id="custom-item-aisle"
              value={itemAisle}
              onChange={(e) => setItemAisle(e.target.value as GroceryAisle)}
              className="flex-1 border border-[#d6d0c4] bg-[#faf9f6] px-2.5 py-2 text-xs"
            >
              {AISLE_ORDER.map((aisle) => (
                <option key={aisle} value={aisle}>
                  {aisle}
                </option>
              ))}
            </select>
            <button
              type="submit"
              aria-label="Add custom item"
              className="inline-flex items-center justify-center border border-[#161614] bg-[#161614] px-3.5 py-2 text-white hover:bg-[#14532d]"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>
        </div>
        {formError && (
          <p role="alert" className="mt-2 text-xs font-medium text-[#991b1b]">
            {formError}
          </p>
        )}
      </form>

      {/* Grouped Shopping List */}
      <div className="mt-8">
        {shoppingList.length === 0 ? (
          <EmptyState
            title="Your shopping list is empty"
            description="Open any recipe and click 'Add to Shopping List', or add custom ingredients above."
            actionLabel="Browse Recipes"
            actionTo="/recipes"
          />
        ) : (
          <div className="space-y-8">
            {AISLE_ORDER.map((aisle) => {
              const items = groupedItems[aisle];
              if (items.length === 0) return null;

              return (
                <section key={aisle} className="border border-[#dcd7cb] bg-white p-6">
                  <div className="flex items-center justify-between border-b border-[#e2ded4] pb-3">
                    <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
                      {aisle}
                    </h2>
                    <span className="font-mono text-xs text-[#5c5850] tabular-nums">
                      {items.length} {items.length === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <ul className="mt-3 divide-y divide-[#efece4]">
                    {items.map((item) => (
                      <li
                        key={item.id}
                        className="flex flex-wrap items-center justify-between gap-3 py-3"
                      >
                        <label className="flex flex-1 cursor-pointer items-start gap-3 text-sm">
                          <input
                            type="checkbox"
                            checked={item.checked}
                            onChange={() => toggleShoppingItem(item.id)}
                            className="mt-1 h-4 w-4 shrink-0 accent-[#14532d]"
                          />
                          <div className={item.checked ? 'line-through text-[#8c857b]' : ''}>
                            <span className="font-medium text-[#161614]">{item.name}</span>
                            {item.recipeTitle && item.recipeSlug && (
                              <span className="block text-xs text-[#6d675d]">
                                From{' '}
                                <Link to={`/recipes/${item.recipeSlug}`} className="underline">
                                  {item.recipeTitle}
                                </Link>
                              </span>
                            )}
                            {item.note && (
                              <span className="block text-xs text-[#14532d]">{item.note}</span>
                            )}
                          </div>
                        </label>

                        <div className="flex items-center gap-2 no-print">
                          <input
                            type="number"
                            step="any"
                            min="0"
                            aria-label={`Quantity for ${item.name}`}
                            value={item.quantity ?? ''}
                            onChange={(e) => {
                              const v = e.target.value.trim();
                              updateShoppingItemQuantity(item.id, v ? Number(v) : null);
                            }}
                            className="w-20 border border-[#d6d0c4] bg-[#faf9f6] px-2 py-1 text-right font-mono text-xs tabular-nums"
                          />
                          <span className="min-w-[3.5rem] text-xs text-[#5c5850]">{item.unit}</span>
                          <button
                            type="button"
                            aria-label={`Remove ${item.name}`}
                            onClick={() => removeShoppingItem(item.id)}
                            className="p-1.5 text-[#6d675d] hover:text-[#991b1b]"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
