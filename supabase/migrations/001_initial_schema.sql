-- =============================================================================
-- Saffron & Ash — Initial PostgreSQL & Row Level Security Schema (Supabase)
-- Run via Supabase SQL Editor or `supabase db push`
-- =============================================================================

create extension if not exists "pgcrypto";

-- 1. Reader & Editor Profiles
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  role text not null default 'reader' check (role in ('reader', 'editor', 'admin')),
  measurement_preference text not null default 'metric' check (measurement_preference in ('metric', 'imperial')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- 2. Chefs & Contributors
create table if not exists public.chefs (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  role text not null,
  city text not null,
  specialty text not null,
  biography text not null,
  portrait_path text,
  is_illustrative boolean not null default false,
  created_at timestamptz not null default now()
);

-- 3. Cuisines
create table if not exists public.cuisines (
  slug text primary key,
  name text not null,
  region text not null,
  summary text not null,
  cultural_essay text not null,
  pantry_essentials text[] not null default '{}'
);

-- 4. Recipes (supports draft vs published editorial workflow)
create table if not exists public.recipes (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null,
  description text not null,
  cuisine_slug text not null references public.cuisines (slug) on update cascade,
  author_id uuid references public.chefs (id) on delete set null,
  meal_type text not null,
  difficulty text not null check (difficulty in ('Easy', 'Moderate', 'Project')),
  cooking_method text not null,
  season text not null,
  prep_time_minutes integer not null check (prep_time_minutes >= 0),
  cook_time_minutes integer not null check (cook_time_minutes >= 0),
  total_time_minutes integer generated always as (prep_time_minutes + cook_time_minutes) stored,
  servings integer not null check (servings > 0),
  serving_label text not null default 'servings',
  categories text[] not null default '{}',
  dietary_tags text[] not null default '{}',
  allergen_disclosures text[] not null default '{}',
  image_url text,
  image_alt text not null,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_recipes_status_published on public.recipes (status, published_at desc);
create index if not exists idx_recipes_cuisine on public.recipes (cuisine_slug);

-- 5. Structured Recipe Ingredients
create table if not exists public.recipe_ingredients (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid not null references public.recipes (id) on delete cascade,
  sort_order integer not null,
  name text not null,
  aisle text not null,
  metric_quantity numeric(10, 2),
  metric_unit text not null default '',
  imperial_quantity numeric(10, 2),
  imperial_unit text not null default '',
  convertible boolean not null default true,
  preparation text
);

create index if not exists idx_recipe_ingredients_recipe on public.recipe_ingredients (recipe_id, sort_order);

-- 6. Recipe Steps
create table if not exists public.recipe_steps (
  id uuid primary key default gen_random_uuid(),
  recipe_id uuid not null references public.recipes (id) on delete cascade,
  step_number integer not null,
  phase text not null check (phase in ('Prep', 'Cook', 'Finish')),
  title text not null,
  instruction text not null,
  duration_minutes integer,
  temperature text,
  tip text
);

-- 7. Editorial Articles
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  title text not null,
  subtitle text not null,
  excerpt text not null,
  category text not null,
  layout_kind text not null,
  author_id uuid references public.chefs (id) on delete set null,
  reading_time_minutes integer not null check (reading_time_minutes > 0),
  body_json jsonb not null default '[]'::jsonb,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now()
);

-- 8. User Private Saved Recipes
create table if not exists public.saved_recipes (
  user_id uuid not null references auth.users (id) on delete cascade,
  recipe_id uuid not null references public.recipes (id) on delete cascade,
  collection text not null default 'Favorites',
  saved_at timestamptz not null default now(),
  primary key (user_id, recipe_id)
);

-- 9. User Private Shopping List Items
create table if not exists public.shopping_list_items (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  quantity numeric(10, 2),
  unit text not null default '',
  aisle text not null,
  checked boolean not null default false,
  recipe_slug text,
  created_at timestamptz not null default now()
);

create index if not exists idx_shopping_list_user on public.shopping_list_items (user_id);

-- 10. Newsletter Subscriptions (server-managed)
create table if not exists public.newsletter_subscriptions (
  id uuid primary key default gen_random_uuid(),
  email text not null unique,
  frequency text not null default 'weekly-dispatch',
  consented_at timestamptz not null default now(),
  unsubscribed_at timestamptz
);

-- =============================================================================
-- Row Level Security (RLS)
-- =============================================================================
alter table public.profiles enable row level security;
alter table public.chefs enable row level security;
alter table public.cuisines enable row level security;
alter table public.recipes enable row level security;
alter table public.recipe_ingredients enable row level security;
alter table public.recipe_steps enable row level security;
alter table public.articles enable row level security;
alter table public.saved_recipes enable row level security;
alter table public.shopping_list_items enable row level security;
alter table public.newsletter_subscriptions enable row level security;

-- Helper check for editor/admin privileges
create or replace function public.is_editorial_staff()
returns boolean
language sql
stable
security definer
as $$
  select exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('editor', 'admin')
  );
$$;

-- Public read access ONLY for published editorial records
create policy "Public read published recipes"
  on public.recipes for select
  using (status = 'published' or public.is_editorial_staff());

create policy "Editors manage recipes"
  on public.recipes for all
  using (public.is_editorial_staff())
  with check (public.is_editorial_staff());

create policy "Public read ingredients of published recipes"
  on public.recipe_ingredients for select
  using (
    exists (
      select 1 from public.recipes r
      where r.id = recipe_id and (r.status = 'published' or public.is_editorial_staff())
    )
  );

create policy "Public read steps of published recipes"
  on public.recipe_steps for select
  using (
    exists (
      select 1 from public.recipes r
      where r.id = recipe_id and (r.status = 'published' or public.is_editorial_staff())
    )
  );

create policy "Public read published articles"
  on public.articles for select
  using (status = 'published' or public.is_editorial_staff());

create policy "Public read chefs and cuisines"
  on public.chefs for select using (true);

create policy "Public read cuisines"
  on public.cuisines for select using (true);

-- Strict user ownership for profiles, saved recipes, and shopping lists
create policy "Users manage own profile"
  on public.profiles for all
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "Users manage own saved recipes"
  on public.saved_recipes for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

create policy "Users manage own shopping list"
  on public.shopping_list_items for all
  using (auth.uid() = user_id)
  with check (auth.uid() = user_id);

-- Newsletter subscriptions are writable via server-side service role only (no public select)
create policy "Editors read newsletter count"
  on public.newsletter_subscriptions for select
  using (public.is_editorial_staff());
