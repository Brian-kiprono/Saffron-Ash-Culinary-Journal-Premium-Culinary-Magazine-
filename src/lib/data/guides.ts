import type { EquipmentGuideEntry, IngredientGuideEntry, TechniqueGuide } from '@/src/types/editorial';

export const TECHNIQUE_GUIDES: TechniqueGuide[] = [
  {
    id: 'tech-spicing-oil',
    slug: 'blooming-whole-spices-in-fat',
    title: 'Blooming Whole Spices in Hot Oil',
    category: 'Aromatics & Flavor Base',
    skillLevel: 'Easy',
    timeRequired: '5 minutes',
    summary:
      'How Swahili pilau and masala kitchens coax fat-soluble essential oils out of cardamom, cloves, cumin, and cinnamon without scorching them.',
    keyPrinciples: [
      'Start spices in warm—never smoking—neutral oil or ghee around 150°C (300°F).',
      'Listen for gentle sizzling and watch cardamom pods swell slightly before adding onions.',
      'Use onions immediately to drop pan temperature and arrest spice cooking before bitterness sets in.',
    ],
    commonMistakes: [
      'Adding ground spices too early into dry high heat, which turns cumin and coriander acrid in seconds.',
      'Crushing cardamom completely to powder when a gentle flat-knife crack keeps broth clean.',
    ],
    relatedRecipeSlugs: ['kenyan-pilau-fragrant-beef-basmati', 'coconut-braised-red-snapper-samaki-wa-nazi'],
  },
  {
    id: 'tech-coconut-braising',
    slug: 'gentle-coconut-milk-emulsions',
    title: 'Simmering Coconut Milk Without Splitting',
    category: 'Sauces & Braising',
    skillLevel: 'Moderate',
    timeRequired: '18 minutes',
    summary:
      'Controlling heat and acidity so Swahili coastal coconut fish sauces stay velvety, glossy, and aromatic rather than curdled.',
    keyPrinciples: [
      'Build the tomato, garlic, turmeric, and tamarind base first before introducing thick coconut milk.',
      'Maintain a bare shiver (around 88°C–92°C) once coconut milk enters the pan; never boil rapidly.',
      'Baste delicate fish fillets gently from the pan perimeter instead of stirring aggressively.',
    ],
    commonMistakes: [
      'Boiling full-fat coconut milk uncovered with high tamarind acid, causing fat separation.',
      'Using sweetened dessert coconut cream instead of unsweetened culinary coconut milk.',
    ],
    relatedRecipeSlugs: ['coconut-braised-red-snapper-samaki-wa-nazi'],
  },
  {
    id: 'tech-hearth-charring',
    slug: 'two-zone-charcoal-roasting',
    title: 'Two-Zone Charcoal & Skillet Searing',
    category: 'Fire & Roasting',
    skillLevel: 'Moderate',
    timeRequired: '35 minutes',
    summary:
      'Achieving the smoky exterior and juicy interior of Kenyan nyama choma, whether over backyard acacia embers or a heavy cast-iron grill.',
    keyPrinciples: [
      'Dry meat thoroughly with salt and air-chill 1 hour ahead so surface moisture doesn’t steam away crust.',
      'Bank coals to one side for searing, then move thick ribs to indirect heat to render fat gently.',
      'Rest meat for 10 minutes on a warm wooden board before slicing against the grain.',
    ],
    commonMistakes: [
      'Basting with sugary marinades over direct flame, which chars sugar before meat cooks through.',
      'Cutting immediately off the fire and losing resting juices.',
    ],
    relatedRecipeSlugs: ['rosemary-nyama-choma-ribs-sukuma-wiki'],
  },
  {
    id: 'tech-tahini-emulsion',
    slug: 'whipping-tahini-emulsions',
    title: 'Emulsifying Sesame Tahini with Ice Water',
    category: 'Dressings & Condiments',
    skillLevel: 'Easy',
    timeRequired: '4 minutes',
    summary:
      'Why tahini seizes thick when lemon juice hits it—and how cold water transforms it back into a pale, cloud-light sauce.',
    keyPrinciples: [
      'Whisk fresh lemon juice and salt into raw tahini first; expect it to tighten into a paste.',
      'Stream in ice-cold water one tablespoon at a time while whisking until the paste loosens and turns ivory.',
      'Season again at the end once dilution reveals true acidity and salt balance.',
    ],
    commonMistakes: [
      'Throwing out seized tahini thinking it broke—it simply needs more water to invert the emulsion.',
    ],
    relatedRecipeSlugs: ['crispy-chickpea-tahini-herb-bowl', 'labneh-zaatar-flatbread-roasted-figs'],
  },
  {
    id: 'tech-spelt-pastry',
    slug: 'handling-whole-grain-spelt-crusts',
    title: 'Shaping Flaky Whole-Grain Spelt Pastry',
    category: 'Pastry & Baking',
    skillLevel: 'Project',
    timeRequired: '45 minutes',
    summary:
      'Spelt gluten is more extensible and fragile than modern bread wheat; chill temperatures and minimal hydration keep crusts crisp.',
    keyPrinciples: [
      'Keep butter pea-sized and ice water measured by weight rather than guesswork.',
      'Rest the dough disc at least 45 minutes in the refrigerator so bran hydrates evenly.',
      'Blind-bake with parchment and pie weights until matte and dry before pouring wet citrus custard.',
    ],
    commonMistakes: [
      'Over-kneading spelt dough, which tears the delicate gluten network and causes shrinkage in the pan.',
    ],
    relatedRecipeSlugs: ['caramelized-meyer-lemon-spelt-tart'],
  },
  {
    id: 'tech-miso-glazing',
    slug: 'scoring-and-broiling-miso-vegetables',
    title: 'Cross-Hatch Scoring & Broiling Miso Glazes',
    category: 'Roasting & Broiling',
    skillLevel: 'Easy',
    timeRequired: '25 minutes',
    summary:
      'Turning spongy aubergine into custardy silk by roasting cut-side down first, then lacquering with white miso at the very end.',
    keyPrinciples: [
      'Score aubergine flesh in a 2cm diamond lattice just shy of the skin so oil and steam circulate.',
      'Roast oiled cut-side down on hot metal first until golden and collapsed.',
      'Brush miso-mirin glaze only during the final 3 minutes under the broiler so sugars blister without burning.',
    ],
    commonMistakes: [
      'Applying miso before a 30-minute bake, which scorches fermented sugars black before the interior softens.',
    ],
    relatedRecipeSlugs: ['white-miso-sesame-glazed-aubergine'],
  },
];

export const INGREDIENT_GUIDES: IngredientGuideEntry[] = [
  {
    id: 'ing-sukuma-wiki',
    slug: 'sukuma-wiki',
    name: 'Sukuma Wiki (East African Collard Greens)',
    botanicalOrOrigin: 'Brassica oleracea var. viridis',
    region: 'Kenya & East Africa',
    seasonality: 'Year-Round',
    flavorProfile: 'Earthy, faintly bitter, mineral-sweet when quickly sautéed with onion and tomato.',
    selectionAndStorage:
      'Look for taut, deep-emerald leaves free of yellowing edges. Wrap unwashed stems in a damp linen towel inside the crisper for up to 5 days.',
    culinaryUses: [
      'Finely shredded into ribbons (chiffonade) and flash-cooked in sweet onion and tomato.',
      'Paired beside nyama choma, ugali, or braised beans to cut richness.',
    ],
    substitutions: ['Tuscan cavolo nero kale', 'Spring collard greens with tough center ribs removed'],
  },
  {
    id: 'ing-cardamom',
    slug: 'green-cardamom',
    name: 'Green Cardamom (Iliki)',
    botanicalOrOrigin: 'Elettaria cardamomum',
    region: 'Swahili Coast, East Africa & South Asia',
    seasonality: 'Year-Round (dried pods)',
    flavorProfile: 'Camphoraceous eucalyptus lift, warm floral spice, subtle citrus brightness.',
    selectionAndStorage:
      'Always buy plump, pale-green whole pods containing dark sticky seeds rather than pre-ground dust, which loses volatile aromatics within weeks.',
    culinaryUses: [
      'Crushed lightly into Kenyan masala chai and morning mandazi dough.',
      'Steeped whole in coastal coconut curries and fragrant pilau.',
    ],
    substitutions: ['Freshly grated nutmeg plus a strip of orange zest (partial aromatic lift)'],
  },
  {
    id: 'ing-tamarind',
    slug: 'tamarind-pulp',
    name: 'Tamarind Pulp (Ukwaju)',
    botanicalOrOrigin: 'Tamarindus indica',
    region: 'Coastal East Africa, South Asia & Latin America',
    seasonality: 'Year-Round (pressed block)',
    flavorProfile: 'Complex sour-sweet tang reminiscent of dried apricot, tart cherry, and citrus.',
    selectionAndStorage:
      'Choose pliable dark-brown seedless pulp blocks. Soak 1 part pulp in 3 parts boiling water for 15 minutes and strain through mesh.',
    culinaryUses: [
      'Balancing rich coconut milk in Swahili samaki wa nazi.',
      'Shaken with steeped hibiscus petals and lime into chilled spritzes.',
    ],
    substitutions: ['Equal parts fresh lime juice and dark brown sugar or pomegranate molasses'],
  },
  {
    id: 'ing-fonio',
    slug: 'fonio-grain',
    name: 'Fonio',
    botanicalOrOrigin: 'Digitaria exilis',
    region: 'West Africa',
    seasonality: 'Year-Round',
    flavorProfile: 'Delicate toasted-nut and thyme aroma, lighter than couscous with tender bite.',
    selectionAndStorage:
      'Store pre-steamed, hulled fonio in an airtight glass jar away from light for up to 12 months.',
    culinaryUses: [
      'Simmered into smoky tomato-pepper Jollof fonio in under 10 minutes.',
      'Fluffed with olive oil and herbs beneath roasted vegetables.',
    ],
    substitutions: ['Fine millet or toasted pearl couscous (note: pearl couscous contains wheat gluten)'],
  },
  {
    id: 'ing-white-miso',
    slug: 'shiro-miso',
    name: 'Shiro (White) Miso',
    botanicalOrOrigin: 'Fermented soybeans, rice koji & sea salt',
    region: 'Japan',
    seasonality: 'Year-Round',
    flavorProfile: 'Mellow, lightly sweet, rounded savory depth without harsh saltiness.',
    selectionAndStorage:
      'Refrigerate in a sealed container. Avoid boiling miso aggressively in soups; whisk off-heat or broil briefly as a glaze.',
    culinaryUses: [
      'Glazing roasted aubergine, winter squash, or charred cabbage.',
      'Whisked with butter or tahini into glossy vegetable dressings.',
    ],
    substitutions: ['Yellow awase miso (reduce added salt slightly)'],
  },
  {
    id: 'ing-zaatar',
    slug: 'wild-zaatar',
    name: 'Zaatar Spice Blend',
    botanicalOrOrigin: 'Origanum syriacum, toasted sesame, sumac & sea salt',
    region: 'Levant',
    seasonality: 'Year-Round',
    flavorProfile: 'Woody herbal thyme, nutty toasted sesame, and bright lemony sumac.',
    selectionAndStorage:
      'Keep in a cool dark cupboard and smell before using; stale blends taste flat and dusty. Refresh with extra toasted sesame if needed.',
    culinaryUses: [
      'Dusted thickly over warm flatbreads brushed with olive oil.',
      'Scattered onto whipped labneh, soft-boiled eggs, or roasted carrots.',
    ],
    substitutions: ['2 parts dried oregano + 1 part toasted sesame seeds + 1 part ground sumac'],
  },
  {
    id: 'ing-spelt',
    slug: 'whole-grain-spelt',
    name: 'Whole-Grain Spelt Flour',
    botanicalOrOrigin: 'Triticum spelta',
    region: 'Europe & Mediterranean',
    seasonality: 'Year-Round',
    flavorProfile: 'Warm toasted walnut sweetness with a tender, crumbly bake.',
    selectionAndStorage:
      'Because whole-grain flours retain wheat germ oils, store in the freezer or refrigerator if keeping longer than 6 weeks.',
    culinaryUses: [
      'Shortcrust citrus tarts, galettes, and savory crackers.',
      'Blended at 30% into sourdough loaves for crust color and aroma.',
    ],
    substitutions: ['Whole wheat pastry flour (contains gluten)'],
  },
  {
    id: 'ing-pilau-masala',
    slug: 'coastal-pilau-masala',
    name: 'Swahili Pilau Masala',
    botanicalOrOrigin: 'Cumin, black pepper, cinnamon, cloves & green cardamom',
    region: 'Kenyan & Tanzanian Coast',
    seasonality: 'Year-Round',
    flavorProfile: 'Warm, deeply earthy cumin anchored by sweet clove and crisp cardamom.',
    selectionAndStorage:
      'Toast whole spices gently in a dry skillet, cool completely, and grind small batches in a mortar or dedicated spice mill.',
    culinaryUses: [
      'Seasoning coastal beef or vegetable pilau.',
      'Rubbed onto roasted cauliflower, carrots, or spiced potatoes.',
    ],
    substitutions: ['Homemade blend of cumin, black pepper, cinnamon, clove, and cardamom'],
  },
];

export const EQUIPMENT_GUIDES: EquipmentGuideEntry[] = [
  {
    id: 'equip-cast-iron',
    slug: 'seasoned-cast-iron-skillet',
    name: '26 cm Seasoned Cast-Iron Skillet',
    category: 'Cookware',
    whyItMatters:
      'Holds relentless thermal mass for blistering Levantine flatbreads, searing nyama choma indoors, and moving dishes seamlessly from stovetop to oven.',
    whatToLookFor: [
      'Even thickness across base and flared walls with two pour spouts or helper handle.',
      'Avoid overly heavy boutique pans if wrist fatigue prevents daily use.',
    ],
    careAndMaintenance:
      'Wash promptly with warm water and a stiff brush while still warm, dry over low heat for 60 seconds, and wipe with a whisper of neutral oil.',
    recommendedForRecipes: ['labneh-zaatar-flatbread-roasted-figs', 'rosemary-nyama-choma-ribs-sukuma-wiki'],
  },
  {
    id: 'equip-mortar-pestle',
    slug: 'heavy-granite-mortar-and-pestle',
    name: 'Unpolished Granite Mortar & Pestle',
    category: 'Prep & Spice Craft',
    whyItMatters:
      'Crushing ginger, garlic, green cardamom, and fresh chilies ruptures plant cell walls more gently than high-speed blades, releasing oil-rich pastes.',
    whatToLookFor: [
      'At least 15 cm interior diameter with rough, unglazed granite interior for grip.',
      'A pestle heavy enough to crush spices with weight rather than wrist strain.',
    ],
    careAndMaintenance:
      'Rinse with warm water and a bristle brush—never dish soap, which porous stone can absorb. Grind dry raw rice once a season to lift residual oils.',
    recommendedForRecipes: ['coconut-braised-red-snapper-samaki-wa-nazi', 'kenyan-spiced-masala-chai-ginger'],
  },
  {
    id: 'equip-digital-scale',
    slug: 'precision-gram-scale',
    name: '0.1 g / 1 g Digital Kitchen Scale',
    category: 'Baking & Measurement',
    whyItMatters:
      'Eliminates flour-packing variance in spelt pastry, mandazi dough, and sourdough, while making metric scaling effortless.',
    whatToLookFor: [
      'Fast tare response, 5 kg capacity, and splash-resistant brushed steel weighing platform.',
      'Physical or tactile buttons that respond reliably with floury fingers.',
    ],
    careAndMaintenance:
      'Wipe clean with a damp cloth; avoid submerging or stacking heavy Dutch ovens on the load cell during storage.',
    recommendedForRecipes: ['caramelized-meyer-lemon-spelt-tart', 'cardamom-mandazi-spiced-masala-chai'],
  },
  {
    id: 'equip-dutch-oven',
    slug: 'enameled-cast-iron-dutch-oven',
    name: '5-Litre Enameled Dutch Oven',
    category: 'Braising & Stewing',
    whyItMatters:
      'Even heat distribution around heavy walls prevents scorching during tomato-pepper reductions, coastal pilau, and slow-simmered githeri.',
    whatToLookFor: [
      'Light cream interior enamel so you can judge onion browning and fond accurately.',
      'Tight-fitting heavy lid that traps steam cleanly for rice and grain dishes.',
    ],
    careAndMaintenance:
      'Never shock hot enamel in cold water. Use wooden or silicone spatulas and soak stubborn fond in warm water with baking soda.',
    recommendedForRecipes: ['kenyan-pilau-fragrant-beef-basmati', 'githeri-charred-corn-kidney-bean-stew'],
  },
  {
    id: 'equip-chef-knife',
    slug: '20cm-high-carbon-chef-knife',
    name: '20 cm Chef’s Knife',
    category: 'Cutlery',
    whyItMatters:
      'Sharp geometry turns fine sukuma wiki shredding, shallot slicing, and citrus supreme work from a chore into rhythmic prep.',
    whatToLookFor: [
      'Balanced pinch-grip bolster and comfortable handle contour for your hand size.',
      'A blade steel you can maintain weekly on a ceramic honing rod.',
    ],
    careAndMaintenance:
      'Hand-wash and dry immediately after cutting acidic tomatoes or limes. Use wood or soft polypropylene boards—never glass or marble.',
    recommendedForRecipes: ['rosemary-nyama-choma-ribs-sukuma-wiki', 'white-miso-sesame-glazed-aubergine'],
  },
  {
    id: 'equip-spice-grinder',
    slug: 'dedicated-spice-mill-or-strainer',
    name: 'Fine-Mesh Stainless Strainer & Tea Pot',
    category: 'Tea & Infusions',
    whyItMatters:
      'Essential for straining crushed Kenyan black tea leaves, fresh ginger pulp, and cardamom husks out of velvety masala chai and tamarind infusions.',
    whatToLookFor: [
      'Double-woven stainless mesh with a stable lip hook that rests securely over wide mugs.',
    ],
    careAndMaintenance:
      'Rinse immediately after dairy chai so milk proteins don’t dry into fine mesh.',
    recommendedForRecipes: ['kenyan-spiced-masala-chai-ginger', 'tamarind-hibiscus-dawa-spritz'],
  },
];
