export type RecipeCategory =
  | 'breakfast'
  | 'lunch'
  | 'dinner'
  | 'desserts'
  | 'baking'
  | 'drinks'
  | 'vegetarian'
  | 'vegan'
  | 'quick-meals';

export type DifficultyLevel = 'Easy' | 'Moderate' | 'Project';

export type CookingMethod =
  | 'Braising'
  | 'Grilling & Hearth'
  | 'Roasting'
  | 'Baking'
  | 'Sautéing'
  | 'Simmering'
  | 'No-Cook';

export type SeasonTag = 'Spring' | 'Summer' | 'Autumn' | 'Winter' | 'Year-Round';

export type MeasurementSystem = 'metric' | 'imperial';

export type GroceryAisle =
  | 'Produce'
  | 'Butcher & Seafood'
  | 'Pantry & Grains'
  | 'Spices & Aromatics'
  | 'Dairy & Chilled'
  | 'Bakery & Oils';

export interface MediaAsset {
  src?: string;
  alt: string;
  caption?: string;
  plateMotif: 'snapper' | 'hearth' | 'cardamom' | 'aubergine' | 'citrus' | 'grains' | 'botanical' | 'mortar' | 'vessel';
  treatment: 'overhead' | 'three-quarter' | 'portrait' | 'documentary' | 'plate';
  credit: string;
  license: string;
}

export interface RecipeIngredient {
  id: string;
  name: string;
  aisle: GroceryAisle;
  metricQuantity: number | null;
  metricUnit: string;
  imperialQuantity: number | null;
  imperialUnit: string;
  convertible: boolean;
  preparation?: string;
  conversionNote?: string;
  optional?: boolean;
}

export interface RecipeStep {
  stepNumber: number;
  phase: 'Prep' | 'Cook' | 'Finish';
  title: string;
  instruction: string;
  durationMinutes?: number;
  temperature?: string;
  ingredientIds?: string[];
  tip?: string;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  cuisineSlug: string;
  cuisineName: string;
  categories: RecipeCategory[];
  mealType: 'Breakfast' | 'Lunch' | 'Dinner' | 'Dessert' | 'Snack & Drink';
  dietaryTags: string[];
  allergenDisclosures: string[];
  difficulty: DifficultyLevel;
  cookingMethod: CookingMethod;
  season: SeasonTag;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  totalTimeMinutes: number;
  servings: number;
  servingLabel: string;
  popularityScore: number;
  publishedAt: string;
  authorId: string;
  image: MediaAsset;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  notes: string[];
  substitutions: string[];
  storageGuidance: string;
  servingSuggestions: string;
  featuredOnHome?: boolean;
  status: 'published' | 'draft';
}

export type ArticleLayoutKind =
  | 'feature-essay'
  | 'chef-interview'
  | 'photo-essay'
  | 'culture-story'
  | 'seasonal-dispatch';

export interface ArticleSection {
  id: string;
  heading?: string;
  paragraphs: string[];
  pullQuote?: string;
  figure?: {
    image: MediaAsset;
    figureNumber: string;
  };
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  excerpt: string;
  category: string;
  layoutKind: ArticleLayoutKind;
  authorId: string;
  publishedAt: string;
  updatedAt?: string;
  readingTimeMinutes: number;
  season: SeasonTag;
  heroImage: MediaAsset;
  leadParagraph: string;
  sections: ArticleSection[];
  relatedRecipeSlugs: string[];
  featuredLead?: boolean;
  isPhotographyFeature?: boolean;
  status: 'published' | 'draft';
}

export interface ChefProfile {
  id: string;
  slug: string;
  name: string;
  role: string;
  city: string;
  specialty: string;
  culinaryInterests: string[];
  biography: string;
  editorialNote: string;
  isIllustrativeContributor: boolean;
  portrait: MediaAsset;
  socialHandle?: string;
}

export interface CuisineGuide {
  slug: string;
  name: string;
  region: string;
  summary: string;
  culturalEssay: string;
  pantryEssentials: string[];
  signatureTechniques: string[];
  featuredAccent: string;
  motif: MediaAsset['plateMotif'];
}

export interface TechniqueGuide {
  id: string;
  slug: string;
  title: string;
  category: string;
  skillLevel: DifficultyLevel;
  timeRequired: string;
  summary: string;
  keyPrinciples: string[];
  commonMistakes: string[];
  relatedRecipeSlugs: string[];
}

export interface IngredientGuideEntry {
  id: string;
  slug: string;
  name: string;
  botanicalOrOrigin: string;
  region: string;
  seasonality: string;
  flavorProfile: string;
  selectionAndStorage: string;
  culinaryUses: string[];
  substitutions: string[];
}

export interface EquipmentGuideEntry {
  id: string;
  slug: string;
  name: string;
  category: string;
  whyItMatters: string;
  whatToLookFor: string[];
  careAndMaintenance: string;
  recommendedForRecipes: string[];
}

export interface SavedRecipeRecord {
  recipeId: string;
  slug: string;
  savedAt: string;
  collection: 'Weeknight' | 'Weekend Projects' | 'East African Table' | 'Favorites';
}

export interface ShoppingListItem {
  id: string;
  name: string;
  quantity: number | null;
  unit: string;
  aisle: GroceryAisle;
  checked: boolean;
  recipeSlug?: string;
  recipeTitle?: string;
  note?: string;
}

export interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  provider: 'supabase' | 'local-guest';
  role: 'reader' | 'editor';
}

export interface NavLinkItem {
  label: string;
  to: string;
  description?: string;
}
