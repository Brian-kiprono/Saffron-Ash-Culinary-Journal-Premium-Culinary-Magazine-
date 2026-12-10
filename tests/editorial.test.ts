import { describe, expect, it } from 'vitest';
import { RECIPES } from '../src/lib/data/recipes';
import { ARTICLES } from '../src/lib/data/articles';
import { CHEF_PROFILES } from '../src/lib/data/chefs';
import { formatQuantity, scaleIngredient } from '../src/lib/utils/measurements';
import {
  DEFAULT_RECIPE_FILTERS,
  filterAndSortRecipes,
  filtersToSearchParams,
  searchParamsToFilters,
} from '../src/lib/utils/recipeFilter';
import { mergeIngredientsIntoList } from '../src/lib/services/storageService';
import { contactSchema, newsletterSchema } from '../src/lib/validation/schemas';

describe('Measurement scaling and unit safety', () => {
  it('formats imperial culinary fractions cleanly', () => {
    expect(formatQuantity(0.5, 'imperial')).toBe('½');
    expect(formatQuantity(1.25, 'imperial')).toBe('1 ¼');
    expect(formatQuantity(2.75, 'imperial')).toBe('2 ¾');
  });

  it('scales metric ingredient quantities proportionally without losing precision', () => {
    const snapper = RECIPES[0].ingredients[0];
    const doubled = scaleIngredient(snapper, 4, 8, 'metric');
    expect(doubled.scaledNumeric).toBe(1400);
    expect(doubled.unitText).toBe('g');
  });

  it('preserves non-convertible whole counts instead of fabricating weight conversions', () => {
    const cardamom = RECIPES[0].ingredients.find((i) => i.id === 'sn-cardamom');
    expect(cardamom).toBeDefined();
    if (!cardamom) return;

    const scaled = scaleIngredient(cardamom, 4, 8, 'imperial');
    expect(scaled.scaledNumeric).toBe(8);
    expect(scaled.unitText).toBe('pods');
  });
});

describe('Recipe discovery engine', () => {
  it('filters by Kenyan & East African cuisine and ingredient search', () => {
    const filtered = filterAndSortRecipes(RECIPES, {
      ...DEFAULT_RECIPE_FILTERS,
      cuisine: 'kenyan-east-african',
      query: 'cardamom',
    });
    expect(filtered.length).toBeGreaterThanOrEqual(2);
    expect(filtered.every((r) => r.cuisineSlug === 'kenyan-east-african')).toBe(true);
  });

  it('combines multiple filters (vegan + quick-meals + maxMinutes)', () => {
    const filtered = filterAndSortRecipes(RECIPES, {
      ...DEFAULT_RECIPE_FILTERS,
      category: 'quick-meals',
      dietary: 'Vegan',
      maxMinutes: 35,
    });
    expect(filtered.length).toBeGreaterThanOrEqual(2);
    expect(filtered.every((r) => r.totalTimeMinutes <= 35)).toBe(true);
  });

  it('round-trips URL search parameters cleanly', () => {
    const state = {
      ...DEFAULT_RECIPE_FILTERS,
      query: 'sukuma',
      cuisine: 'kenyan-east-african',
      maxMinutes: 60,
      sort: 'quickest' as const,
    };
    const params = filtersToSearchParams(state);
    const parsed = searchParamsToFilters(params);
    expect(parsed).toEqual(state);
  });
});

describe('Shopping list safe unit merging', () => {
  it('combines matching ingredient names with identical units and separates incompatible units', () => {
    const first = mergeIngredientsIntoList([], [
      {
        name: 'Red onion',
        quantity: 200,
        unit: 'g',
        aisle: 'Produce',
        recipeSlug: 'a',
        recipeTitle: 'Recipe A',
      },
    ]);
    const second = mergeIngredientsIntoList(first.nextList, [
      {
        name: 'Red onion',
        quantity: 100,
        unit: 'g',
        aisle: 'Produce',
        recipeSlug: 'b',
        recipeTitle: 'Recipe B',
      },
      {
        name: 'Red onion',
        quantity: 1,
        unit: 'medium onion',
        aisle: 'Produce',
        recipeSlug: 'c',
        recipeTitle: 'Recipe C',
      },
    ]);

    expect(second.nextList).toHaveLength(2);
    expect(second.nextList[0].quantity).toBe(300);
    expect(second.nextList[1].unit).toBe('medium onion');
  });
});

describe('Editorial integrity and Zod validation', () => {
  it('validates all recipes have coherent steps, ingredients, and valid author IDs', () => {
    const chefIds = new Set(CHEF_PROFILES.map((c) => c.id));
    for (const recipe of RECIPES) {
      expect(recipe.ingredients.length).toBeGreaterThan(0);
      expect(recipe.steps.length).toBeGreaterThan(0);
      expect(chefIds.has(recipe.authorId)).toBe(true);
    }
    for (const article of ARTICLES) {
      expect(article.sections.length).toBeGreaterThan(0);
      expect(chefIds.has(article.authorId)).toBe(true);
    }
  });

  it('rejects invalid newsletter and contact payloads', () => {
    expect(
      newsletterSchema.safeParse({ email: 'not-an-email', frequency: 'weekly-dispatch', consent: true }).success,
    ).toBe(false);
    expect(
      newsletterSchema.safeParse({ email: 'reader@example.com', frequency: 'weekly-dispatch', consent: false }).success,
    ).toBe(false);
    expect(
      contactSchema.safeParse({
        name: 'A',
        email: 'reader@example.com',
        topic: 'general',
        message: 'Too short',
      }).success,
    ).toBe(false);
  });
});
