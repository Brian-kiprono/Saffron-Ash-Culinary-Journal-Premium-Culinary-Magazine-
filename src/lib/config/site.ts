import type { NavLinkItem, RecipeCategory } from '@/src/types/editorial';

export const BRAND_CONFIG = {
  name: 'Saffron & Ash',
  shortMark: 'S&A',
  tagline: 'An Independent Journal of Culinary Culture, Hearth & Craft',
  edition: 'Vol. IV · Issue 12',
  editorialCity: 'Nairobi & London',
  contactEmail: 'editorial@saffronandash.example',
  pressEmail: 'press@saffronandash.example',
  copyrightYear: 2026,
  illustrativeNotice:
    'All sample recipes, essays, and contributor profiles in this starter library are original illustrative editorial works created for Saffron & Ash.',
} as const;

export const PRIMARY_NAV_LINKS: NavLinkItem[] = [
  { label: 'Recipes', to: '/recipes' },
  { label: 'Stories', to: '/stories' },
  { label: 'Cuisines', to: '/cuisines' },
  { label: 'Guides', to: '/techniques' },
  { label: 'Chefs', to: '/chefs' },
];

export const CATEGORY_DEFINITIONS: Array<{
  slug: RecipeCategory;
  label: string;
  shortDescription: string;
}> = [
  {
    slug: 'breakfast',
    label: 'Breakfast',
    shortDescription: 'Cardamom pastries, spiced chai, and unhurried morning plates.',
  },
  {
    slug: 'lunch',
    label: 'Lunch',
    shortDescription: 'Grain bowls, vibrant stews, and midday market dishes.',
  },
  {
    slug: 'dinner',
    label: 'Dinner',
    shortDescription: 'Hearth-roasted meats, coastal coconut braises, and evening suppers.',
  },
  {
    slug: 'desserts',
    label: 'Desserts',
    shortDescription: 'Citrus tarts, warm spiced cookies, and fruit-led finishes.',
  },
  {
    slug: 'baking',
    label: 'Baking',
    shortDescription: 'Spelt crusts, blistered flatbreads, and tender fried doughs.',
  },
  {
    slug: 'drinks',
    label: 'Drinks',
    shortDescription: 'Masala chai infusions, tamarind spritzes, and botanical coolers.',
  },
  {
    slug: 'vegetarian',
    label: 'Vegetarian',
    shortDescription: 'Vegetable-centered plates anchored by dairy, herbs, and smoke.',
  },
  {
    slug: 'vegan',
    label: 'Vegan',
    shortDescription: 'Naturally plant-based traditions from East and West Africa to Kyoto.',
  },
  {
    slug: 'quick-meals',
    label: 'Quick Meals',
    shortDescription: 'Weeknight dishes on the table in 35 minutes or less.',
  },
];

export const FOOTER_COLUMNS = {
  publication: [
    { label: 'Editorial Stories', to: '/stories' },
    { label: 'Food Photography', to: '/photography' },
    { label: 'Chef Profiles', to: '/chefs' },
    { label: 'Global Cuisines', to: '/cuisines' },
  ],
  kitchen: [
    { label: 'Recipe Index', to: '/recipes' },
    { label: 'Cooking Techniques', to: '/techniques' },
    { label: 'Ingredients Guide', to: '/ingredients' },
    { label: 'Kitchen Equipment', to: '/equipment' },
  ],
  readerTools: [
    { label: 'Saved Recipes', to: '/saved' },
    { label: 'Shopping List', to: '/shopping-list' },
    { label: 'Newsletter', to: '/newsletter' },
    { label: 'Account & Sync', to: '/account' },
    { label: 'Editorial Studio', to: '/editorial-studio' },
  ],
  magazine: [
    { label: 'About & Editorial Team', to: '/about' },
    { label: 'Contact & Pitches', to: '/contact' },
    { label: 'Privacy & Cookies', to: '/privacy' },
    { label: 'Terms & Attribution', to: '/terms' },
  ],
} as const;

export const SOCIAL_LINKS = [
  { label: 'Instagram', href: 'https://instagram.com', handle: '@saffronandash' },
  { label: 'YouTube', href: 'https://youtube.com', handle: 'Saffron & Ash Kitchen' },
  { label: 'Pinterest', href: 'https://pinterest.com', handle: 'Saffron & Ash Archive' },
] as const;

export const RUNTIME_CONFIG = {
  supabaseUrl: import.meta.env.VITE_SUPABASE_URL?.trim() || '',
  supabaseAnonKey: import.meta.env.VITE_SUPABASE_ANON_KEY?.trim() || '',
  get isSupabaseConfigured(): boolean {
    return Boolean(this.supabaseUrl && this.supabaseAnonKey);
  },
};
