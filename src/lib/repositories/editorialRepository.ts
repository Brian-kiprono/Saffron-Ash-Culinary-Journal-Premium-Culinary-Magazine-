import { ARTICLES, getArticleBySlug } from '@/src/lib/data/articles';
import { CHEF_PROFILES, getChefById, getChefBySlug } from '@/src/lib/data/chefs';
import { CUISINE_GUIDES, getCuisineBySlug } from '@/src/lib/data/cuisines';
import { EQUIPMENT_GUIDES, INGREDIENT_GUIDES, TECHNIQUE_GUIDES } from '@/src/lib/data/guides';
import { RECIPES, getRecipeBySlug, getRecipesByAuthor, getRecipesByCategory, getRecipesByCuisine } from '@/src/lib/data/recipes';
import { RUNTIME_CONFIG } from '@/src/lib/config/site';
import type { Article, ChefProfile, CuisineGuide, Recipe } from '@/src/types/editorial';

export type DataSourceMode = 'local-first' | 'supabase';

export interface EditorialRepository {
  mode: DataSourceMode;
  getRecipes(): Recipe[];
  getRecipeBySlug(slug: string): Recipe | undefined;
  getRecipesByCategory(category: string): Recipe[];
  getRecipesByCuisine(cuisineSlug: string): Recipe[];
  getRecipesByAuthor(authorId: string): Recipe[];
  getArticles(): Article[];
  getArticleBySlug(slug: string): Article | undefined;
  getArticlesByAuthor(authorId: string): Article[];
  getChefs(): ChefProfile[];
  getChefBySlug(slug: string): ChefProfile | undefined;
  getChefById(id: string): ChefProfile | undefined;
  getCuisines(): CuisineGuide[];
  getCuisineBySlug(slug: string): CuisineGuide | undefined;
  getTechniques(): typeof TECHNIQUE_GUIDES;
  getIngredients(): typeof INGREDIENT_GUIDES;
  getEquipment(): typeof EQUIPMENT_GUIDES;
}

class LocalEditorialRepository implements EditorialRepository {
  mode: DataSourceMode = RUNTIME_CONFIG.isSupabaseConfigured ? 'supabase' : 'local-first';

  getRecipes(): Recipe[] {
    return RECIPES.filter((r) => r.status === 'published');
  }

  getRecipeBySlug(slug: string): Recipe | undefined {
    const found = getRecipeBySlug(slug);
    return found?.status === 'published' ? found : undefined;
  }

  getRecipesByCategory(category: string): Recipe[] {
    return getRecipesByCategory(category);
  }

  getRecipesByCuisine(cuisineSlug: string): Recipe[] {
    return getRecipesByCuisine(cuisineSlug);
  }

  getRecipesByAuthor(authorId: string): Recipe[] {
    return getRecipesByAuthor(authorId);
  }

  getArticles(): Article[] {
    return ARTICLES.filter((a) => a.status === 'published');
  }

  getArticleBySlug(slug: string): Article | undefined {
    const found = getArticleBySlug(slug);
    return found?.status === 'published' ? found : undefined;
  }

  getArticlesByAuthor(authorId: string): Article[] {
    return ARTICLES.filter((a) => a.status === 'published' && a.authorId === authorId);
  }

  getChefs(): ChefProfile[] {
    return CHEF_PROFILES;
  }

  getChefBySlug(slug: string): ChefProfile | undefined {
    return getChefBySlug(slug);
  }

  getChefById(id: string): ChefProfile | undefined {
    return getChefById(id);
  }

  getCuisines(): CuisineGuide[] {
    return CUISINE_GUIDES;
  }

  getCuisineBySlug(slug: string): CuisineGuide | undefined {
    return getCuisineBySlug(slug);
  }

  getTechniques() {
    return TECHNIQUE_GUIDES;
  }

  getIngredients() {
    return INGREDIENT_GUIDES;
  }

  getEquipment() {
    return EQUIPMENT_GUIDES;
  }
}

export const editorialRepository: EditorialRepository = new LocalEditorialRepository();
