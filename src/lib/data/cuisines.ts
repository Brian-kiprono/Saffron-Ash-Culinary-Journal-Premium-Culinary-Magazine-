import type { CuisineGuide } from '@/src/types/editorial';

export const CUISINE_GUIDES: CuisineGuide[] = [
  {
    slug: 'kenyan-east-african',
    name: 'Kenyan & East African',
    region: 'East Africa & Swahili Coast',
    summary:
      'From Mombasa coconut-tamarind fish braises and cardamom-perfumed pilau to Nairobi highland nyama choma, crisp sukuma wiki, and morning mandazi.',
    culturalEssay:
      'Kenyan cooking lives in the dialogue between two distinct geographies. Along the Indian Ocean coast from Lamu to Mombasa, centuries of maritime trade shaped a kitchen anchored by freshly grated coconut, tamarind pulp, green cardamom, cloves, and fragrant basmati rice. Inland across the Rift Valley and central highlands, the table shifts toward smoke, iron, and earth: slow-charred goat or beef over acacia coals, mineral-rich sukuma wiki wilted in tomatoes and onions, nutty maize and kidney bean githeri, and bright kachumbari salads sharp with lime and chili.',
    pantryEssentials: [
      'Freshly pressed coconut milk (tui)',
      'Whole green cardamom, cloves & cinnamon bark',
      'Tamarind pulp (ukwaju)',
      'Kenyan black CTC tea leaves & fresh ginger',
      'Sukuma wiki (collard greens) & red onions',
      'Coriander leaf (dhania) & bird’s eye chili',
    ],
    signatureTechniques: [
      'Blooming whole pilau spices in hot neutral oil before adding onions',
      'Simmering fish gently in thick first-press coconut milk without boiling',
      'Flash-wilting collard greens over high heat to preserve emerald color',
      'Double-steeping crushed ginger and cardamom into spiced milk chai',
    ],
    featuredAccent: '#14532D',
    motif: 'snapper',
  },
  {
    slug: 'west-african',
    name: 'West African',
    region: 'Ghana, Senegal & Nigeria',
    summary:
      'Smoky roasted pepper reductions, ancient fonio and millet grains, nutty groundnut stews, and slow-caramelized alliums.',
    culturalEssay:
      'West African kitchens treat aromatics as architecture. Tomatoes, sweet red peppers, Scotch bonnets, ginger, and shallots are roasted or simmered down until their water evaporates and their sugars concentrate into an intense crimson base. Paired with quick-steaming fonio—one of the continent’s oldest cultivated grains—or sweet ripe plantains, these flavors offer extraordinary depth without heavy reliance on dairy.',
    pantryEssentials: [
      'Pre-steamed fonio or parboiled long-grain rice',
      'Sweet bell peppers & fresh Scotch bonnet',
      'Fresh ginger root & thyme',
      'Tomato paste & smoked paprika',
      'Ripe yellow-black plantains',
    ],
    signatureTechniques: [
      'Frying tomato-pepper purée until oil separates cleanly at the edges',
      'Fluffing delicate fonio with steam rather than drowning in water',
      'Balancing capsaicin heat with sweet plantain caramelization',
    ],
    featuredAccent: '#92400E',
    motif: 'grains',
  },
  {
    slug: 'japanese',
    name: 'Japanese',
    region: 'Kyoto & Contemporary Home Kitchen',
    summary:
      'Restrained umami built from fermented miso, toasted sesame, kelp broths, crisp shallots, and seasonal vegetables.',
    culturalEssay:
      'Great Japanese home cooking avoids fussiness in favor of clarity. A single eggplant scored on the diagonal and brushed with sweet white miso broils into silk in fifteen minutes; a bowl of short-grain rice steamed properly provides all the structure a meal needs.',
    pantryEssentials: [
      'Shiro (white) miso paste',
      'Toasted sesame oil & sesame seeds',
      'Mirin & rice vinegar',
      'Short-grain Japonica rice',
      'Scallions & fresh ginger',
    ],
    signatureTechniques: [
      'Cross-hatching dense vegetables so glazes penetrate evenly',
      'Broiling miso glazes briefly for blistered caramelization without burning',
      'Frying thin shallot rings in cool-starting oil for crisp garnish',
    ],
    featuredAccent: '#1C1917',
    motif: 'aubergine',
  },
  {
    slug: 'levantine',
    name: 'Levantine',
    region: 'Jordan, Lebanon & Syria',
    summary:
      'Strained yogurt labneh, wild thyme zaatar, sesame tahini emulsions, and blistered cast-iron flatbreads.',
    culturalEssay:
      'The Levantine table celebrates contrast: cool tangy labneh against warm olive oil, crisp toasted sesame against tart sumac, charred flatbread torn straight from a blistering skillet alongside sweet roasted figs or crispy spiced chickpeas.',
    pantryEssentials: [
      'Stone-ground sesame tahini',
      'Wild thyme zaatar & sumac',
      'Strained thick yogurt or labneh',
      'Extra-virgin olive oil & dried chickpeas',
      'Pomegranate molasses',
    ],
    signatureTechniques: [
      'Emulsifying tahini with ice-cold water and lemon until ivory and whipped',
      'Blistering yeast flatbreads on dry cast iron for pocketed char',
      'Infusing warm olive oil gently with crushed spices off the flame',
    ],
    featuredAccent: '#14532D',
    motif: 'mortar',
  },
  {
    slug: 'mediterranean',
    name: 'Mediterranean',
    region: 'Southern Europe & Coastal Citrus',
    summary:
      'Whole-grain spelt pastry, browned butter, fragrant Meyer lemons, rosemary, and stone-milled olive oil.',
    culturalEssay:
      'Where coastal orchards meet grain mills, dessert and baking lean savory-sweet. Spelt flour brings toasted hazelnut notes to tart shells, while whole thinly sliced citrus caramelized in honey and thyme turns an afternoon pastry into something memorable.',
    pantryEssentials: [
      'Whole-grain spelt flour',
      'Fruity extra-virgin olive oil',
      'Meyer lemons & fresh thyme',
      'Cultured butter & flaky sea salt',
    ],
    signatureTechniques: [
      'Blind-baking spelt pastry with chilled fats for crisp edges',
      'Caramelizing paper-thin citrus wheels directly over custard',
      'Browning butter until milk solids smell deeply of toasted hazelnuts',
    ],
    featuredAccent: '#92400E',
    motif: 'citrus',
  },
  {
    slug: 'latin-american',
    name: 'Latin American',
    region: 'Oaxaca & Coastal Markets',
    summary:
      'Charred aromatics, silky black beans, pickled red onions, crisp corn tortillas, and bright citrus.',
    culturalEssay:
      'From Oaxacan comal roasting to coastal lime-cured salads, Latin American pantry cooking relies on humble dried beans and stone-ground masa elevated by blistered chiles, avocado leaf or oregano, and sharp vinegar pickles.',
    pantryEssentials: [
      'Dried black beans & cumin',
      'Corn tortillas or masa harina',
      'Sweet plantains & avocados',
      'Lime, oregano & pickled red onion',
    ],
    signatureTechniques: [
      'Dry-charring tomatoes and garlic on a cast-iron comal before blending',
      'Simmering black beans with whole aromatics and finishing with acid',
      'Quick-pickling sliced red onion in lime juice and salt',
    ],
    featuredAccent: '#14532D',
    motif: 'botanical',
  },
];

export function getCuisineBySlug(slug: string): CuisineGuide | undefined {
  return CUISINE_GUIDES.find((c) => c.slug === slug);
}
