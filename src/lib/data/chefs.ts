import type { ChefProfile } from '@/src/types/editorial';

export const CHEF_PROFILES: ChefProfile[] = [
  {
    id: 'chef-amina-mwangi',
    slug: 'amina-mwangi',
    name: 'Amina Mwangi',
    role: 'Senior Hearth & East African Culinary Editor',
    city: 'Nairobi & Mombasa',
    specialty: 'Swahili coastal seafood, highland greens, and wood-fired cooking',
    culinaryInterests: [
      'Swahili Spice Blending',
      'Coastal Coconut Reductions',
      'Heirloom Kenyan Grains',
      'Open-Fire Roasting',
    ],
    biography:
      'Born between Nairobi and Mombasa, Amina spent a decade documenting home kitchens along the Kenyan coast before joining Saffron & Ash as Senior Culinary Editor. Her work focuses on the quiet precision of East African pantry craft—freshly pressed coconut milk, stone-ground whole spices, and seasonal highland produce cooked over acacia charcoal.',
    editorialNote:
      'Illustrative publication contributor profile created for Saffron & Ash editorial demonstrations.',
    isIllustrativeContributor: true,
    portrait: {
      src: '/src/assets/images/chef_nairobi_kitchen_1796923186199.jpg',
      alt: 'Chef plating fresh herbs over a wood-fired hearth in a sunlit Nairobi kitchen',
      caption: 'Evening prep at the test hearth, Nairobi.',
      plateMotif: 'hearth',
      treatment: 'portrait',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    socialHandle: '@aminamwangi.kitchen',
  },
  {
    id: 'chef-kofi-mensah',
    slug: 'kofi-mensah',
    name: 'Kofi Mensah',
    role: 'Contributing West African Pantry & Grain Specialist',
    city: 'Accra & London',
    specialty: 'Ancient African grains, fermented condiments, and plant-forward stews',
    culinaryInterests: [
      'Fonio & Sorghum',
      'Smoked Pepper Concentrates',
      'Fermented Locust Bean',
      'Root Vegetable Roasting',
    ],
    biography:
      'Kofi investigates how heritage West African grains like fonio and millet adapt to contemporary home stoves without losing their nutty character. His recipes favor deep soffrito bases of roasted peppers, ginger, and slow-caramelized shallots.',
    editorialNote:
      'Illustrative publication contributor profile created for Saffron & Ash editorial demonstrations.',
    isIllustrativeContributor: true,
    portrait: {
      src: '/src/assets/images/chef_kofi_grain_kitchen_1796923952828.jpg',
      alt: 'Portrait of Chef Kofi Mensah inspecting heirloom West African fonio grains in a bright kitchen',
      caption: 'In Kofi Mensah’s West African grain kitchen.',
      plateMotif: 'grains',
      treatment: 'portrait',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    socialHandle: '@kofimensah.table',
  },
  {
    id: 'chef-mei-ling-sato',
    slug: 'mei-ling-sato',
    name: 'Mei-Ling Sato',
    role: 'Fermentation & Vegetable Craft Columnist',
    city: 'Kyoto & Melbourne',
    specialty: 'Koji, miso glazes, kelp broths, and weeknight vegetable technique',
    culinaryInterests: [
      'White & Red Miso Aging',
      'Kombu & Shiitake Dashi',
      'High-Heat Roasting',
      'Quick Pickling',
    ],
    biography:
      'Mei-Ling writes on the intersection of pantry fermentation and fast, restrained weeknight cooking. She treats miso, mirin, and toasted sesame not as shortcuts, but as concentrated seasoning architectures that amplify seasonal vegetables.',
    editorialNote:
      'Illustrative publication contributor profile created for Saffron & Ash editorial demonstrations.',
    isIllustrativeContributor: true,
    portrait: {
      src: '/src/assets/images/chef_meiling_ferment_studio_1796923950355.jpg',
      alt: 'Portrait of Chef Mei-Ling Sato beside stoneware fermentation crocks in a sunlit studio',
      caption: 'In Mei-Ling Sato’s fermentation and vegetable studio.',
      plateMotif: 'aubergine',
      treatment: 'portrait',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    socialHandle: '@meilingsato.ferments',
  },
  {
    id: 'chef-tariq-al-mansoor',
    slug: 'tariq-al-mansoor',
    name: 'Tariq Al-Mansoor',
    role: 'Levantine Bread & Pantry Editor',
    city: 'Amman & Marseille',
    specialty: 'Stone-baked flatbreads, strained yogurt, sumac, and olive oil',
    culinaryInterests: [
      'Wild Zaatar Blends',
      'Strained Labneh',
      'Hearth Flatbreads',
      'Preserved Citrus',
    ],
    biography:
      'Tariq focuses on the shared Mediterranean and Levantine pantry—cold-pressed olive oils, cured olives, strained dairy, and blistered doughs cooked on scorching cast iron when a masonry oven is out of reach.',
    editorialNote:
      'Illustrative publication contributor profile created for Saffron & Ash editorial demonstrations.',
    isIllustrativeContributor: true,
    portrait: {
      src: '/src/assets/images/chef_tariq_levantine_bakery_1796923953780.jpg',
      alt: 'Portrait of Chef Tariq Al-Mansoor stretching flatbread dough beside olive oil and zaatar in a bright bakery',
      caption: 'At Tariq Al-Mansoor’s Levantine dough bench.',
      plateMotif: 'mortar',
      treatment: 'portrait',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    socialHandle: '@tariq.hearth',
  },
  {
    id: 'chef-clara-lindqvist',
    slug: 'clara-lindqvist',
    name: 'Clara Lindqvist',
    role: 'Pastry, Grain & Morning Table Editor',
    city: 'Copenhagen & Lisbon',
    specialty: 'Heritage wheat pastry, citrus curds, brown butter, and morning viennoiserie',
    culinaryInterests: [
      'Spelt & Rye Pastry',
      'Caramelized Citrus',
      'Cardamom Baking',
      'Olive Oil Custards',
    ],
    biography:
      'Clara develops baking recipes built around whole-grain structure, browned dairy, and restrained sweetness—letting bitter citrus peel, toasted nuts, and aromatic cardamom carry the finish.',
    editorialNote:
      'Illustrative publication contributor profile created for Saffron & Ash editorial demonstrations.',
    isIllustrativeContributor: true,
    portrait: {
      src: '/src/assets/images/dish_sourdough_citrus_tart_1796923184203.jpg',
      alt: 'Caramelized Meyer lemon spelt tart baked by Clara Lindqvist',
      caption: 'From Clara Lindqvist’s pastry workbench.',
      plateMotif: 'citrus',
      treatment: 'overhead',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    socialHandle: '@claralindqvist.bake',
  },
];

export function getChefBySlug(slug: string): ChefProfile | undefined {
  return CHEF_PROFILES.find((chef) => chef.slug === slug);
}

export function getChefById(id: string): ChefProfile | undefined {
  return CHEF_PROFILES.find((chef) => chef.id === id);
}
