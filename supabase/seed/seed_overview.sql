-- =============================================================================
-- Saffron & Ash — Seed Reference for Supabase Cuisines
-- Run after 001_initial_schema.sql when connecting a remote Supabase database.
-- =============================================================================

insert into public.cuisines (slug, name, region, summary, cultural_essay, pantry_essentials)
values
  (
    'kenyan-east-african',
    'Kenyan & East African',
    'East Africa & Swahili Coast',
    'Coconut-tamarind seafood braises, whole-spice pilau, wood-fired nyama choma, and emerald sukuma wiki.',
    'Kenyan cooking lives in the dialogue between Indian Ocean maritime spice trade and Rift Valley highland hearth traditions.',
    array['Coconut milk (tui)', 'Green cardamom', 'Tamarind pulp', 'Kenyan CTC black tea', 'Sukuma wiki']
  ),
  (
    'west-african',
    'West African',
    'Ghana, Senegal & Nigeria',
    'Smoky roasted pepper reductions, ancient fonio grains, and sweet caramelized plantains.',
    'West African kitchens treat deeply reduced tomato, pepper, ginger, and shallot bases as structural seasoning.',
    array['Pre-steamed fonio', 'Red bell peppers', 'Fresh ginger', 'Thyme']
  ),
  (
    'japanese',
    'Japanese',
    'Kyoto & Contemporary Home Kitchen',
    'Restrained umami built from white miso, toasted sesame, and short-grain rice.',
    'Japanese home cooking pairs minimal seasoning architectures with precise heat control.',
    array['Shiro miso', 'Mirin', 'Toasted sesame oil', 'Short-grain rice']
  ),
  (
    'levantine',
    'Levantine',
    'Jordan, Lebanon & Syria',
    'Strained yogurt labneh, wild thyme zaatar, whipped tahini, and cast-iron flatbreads.',
    'The Levantine table celebrates contrast between cool strained dairy, bright sumac, and warm blistered bread.',
    array['Sesame tahini', 'Wild zaatar', 'Strained yogurt', 'Extra-virgin olive oil']
  ),
  (
    'mediterranean',
    'Mediterranean',
    'Southern Europe & Coastal Citrus',
    'Whole-grain spelt pastry, browned butter, Meyer lemons, and fragrant herbs.',
    'Coastal baking leans savory-sweet, letting bitter citrus peel and nutty grain structure carry desserts.',
    array['Whole-grain spelt flour', 'Meyer lemons', 'Fresh thyme', 'Extra-virgin olive oil']
  ),
  (
    'latin-american',
    'Latin American',
    'Oaxaca & Coastal Markets',
    'Cumin-simmered black beans, sweet plantains, corn tortillas, and lime-pickled red onion.',
    'Stone-ground corn masa and slow-simmered dried beans brightened with blistered aromatics and lime.',
    array['Black beans', 'Corn tostadas', 'Sweet plantains', 'Lime']
  )
on conflict (slug) do nothing;
