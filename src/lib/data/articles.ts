import type { Article } from '@/src/types/editorial';

export const ARTICLES: Article[] = [
  {
    id: 'art-swahili-coast-kitchen',
    slug: 'tides-of-cardamom-and-coconut-along-the-swahili-coast',
    title: 'Tides of Cardamom and Coconut Along the Swahili Coast',
    subtitle:
      'Why coastal Kenyan cooking treats freshly pressed coconut milk, tamarind, and whole spices with the precision of classical sauce work.',
    excerpt:
      'From morning mandazi stalls in Old Town Mombasa to clay-pot red snapper simmered at dusk, the Swahili coast offers one of the world’s most poised maritime cuisines.',
    category: 'Food Culture',
    layoutKind: 'feature-essay',
    authorId: 'chef-amina-mwangi',
    publishedAt: '2026-11-18',
    updatedAt: '2026-12-02',
    readingTimeMinutes: 7,
    season: 'Year-Round',
    featuredLead: true,
    heroImage: {
      src: '/src/assets/images/hero_swahili_feast_1796923183547.jpg',
      alt: 'Coconut-braised red snapper in a stoneware dish surrounded by charred chapati, pickled mango, lime, and fresh coriander',
      caption: 'Samaki wa nazi served warm with flaky chapati, pickled green mango, and lime.',
      plateMotif: 'snapper',
      treatment: 'three-quarter',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    leadParagraph:
      'Before the midday heat settles over Mombasa’s narrow coral-stone lanes, the air already carries a quiet inventory of the day’s cooking: green cardamom cracking under a rolling pin, grated white coconut steeped in warm water, and wood smoke curling beneath wide iron karais.',
    sections: [
      {
        id: 'sec-two-pressings',
        heading: 'The Discipline of First and Second Pressings',
        paragraphs: [
          'In Swahili kitchens, coconut milk is rarely treated as a single uniform ingredient out of a tin. Traditional preparation divides fresh grated coconut meat into two distinct extractions: the thin second pressing (tui jepesi) used to cook aromatics and soften fish or vegetables, and the rich, cream-thick first pressing (tui zito) swirled in only at the end.',
          'Even when home cooks reach for good unsweetened canned coconut milk outside East Africa, mimicking this two-stage rhythm changes everything. Diluting a portion with fish stock or water for the early simmer, then finishing off-heat with thick cream and sour tamarind, prevents the oil from splitting and preserves a clean oceanic sweetness.',
        ],
        pullQuote:
          'Coastal Kenyan cooking never shouts with heat alone; its signature is tension between sweet coconut, sharp tamarind, and resinous whole spice.',
      },
      {
        id: 'sec-spice-architecture',
        heading: 'Whole Spices Over Powdered Shortcuts',
        paragraphs: [
          'Walk through Marikiti Market and you rarely see generic curry powders leading the display. Instead, cooks buy green cardamom pods, dark cloves, cinnamon quills, and cumin seeds whole, grinding or bruising only what the evening pot demands.',
          'When whole spices bloom gently in neutral oil before red onions hit the pan, they perfume the fat without turning murky. Served beside blistered chapati—layered with ghee and rolled thin enough to tear into wisps—a single coastal braise feels both deeply comforting and remarkably bright.',
        ],
        figure: {
          figureNumber: 'Fig. 1',
          image: {
            src: '/src/assets/images/dish_cardamom_mandazi_chai_1796923183770.jpg',
            alt: 'Golden cardamom mandazi pastries next to spiced Kenyan masala chai',
            caption: 'Morning mandazi scented with freshly crushed green cardamom and warm milk chai.',
            plateMotif: 'cardamom',
            treatment: 'overhead',
            credit: 'Saffron & Ash Original Commission',
            license: 'Publication Original',
          },
        },
      },
    ],
    relatedRecipeSlugs: [
      'coconut-braised-red-snapper-samaki-wa-nazi',
      'cardamom-mandazi-spiced-masala-chai',
      'kenyan-pilau-fragrant-beef-basmati',
    ],
    status: 'published',
  },
  {
    id: 'art-interview-nairobi-hearth',
    slug: 'smoke-patience-and-sukuma-inside-a-nairobi-wood-kitchen',
    title: 'Smoke, Patience, and Sukuma: Inside a Nairobi Wood-Fired Kitchen',
    subtitle:
      'Senior editor Amina Mwangi on why Kenyan highland ingredients deserve slow fire, sharp knives, and zero apology.',
    excerpt:
      'A conversation on cooking over acacia embers, treating collard greens with respect, and documenting East African home kitchens without museum distance.',
    category: 'Chef Interview',
    layoutKind: 'chef-interview',
    authorId: 'chef-amina-mwangi',
    publishedAt: '2026-11-28',
    readingTimeMinutes: 6,
    season: 'Autumn',
    heroImage: {
      src: '/src/assets/images/chef_nairobi_kitchen_1796923186199.jpg',
      alt: 'East African chef finishing a wood-fired dish with fresh herbs in a sunlit Nairobi kitchen',
      caption: 'Finishing plates beside the brick hearth prior to dinner service.',
      plateMotif: 'hearth',
      treatment: 'documentary',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    leadParagraph:
      'At five in the afternoon, the kitchen window throws long amber light across stainless prep tables while acacia logs settle from flame into white-edged coals. We sat down by the hearth to talk about why East African technique belongs at the center of international food journalism.',
    sections: [
      {
        id: 'sec-interview-1',
        heading: 'On Treating Everyday Greens as Centerpiece',
        paragraphs: [
          '“People sometimes assume nyama choma is only about the meat,” Amina says, turning a tray of ribbed goat cuts salted two hours earlier. “In truth, a great plate lives or dies by what sits next to it. If your sukuma wiki is over-boiled gray mush, the whole meal feels heavy. Slice the leaves thin, flash them in sweet onion and ripe tomato for four minutes, and finish with lime—suddenly the whole table wakes up.”',
        ],
        pullQuote:
          'Technique is not something imported from Europe. Every grandmother who knows exactly when pilau rice stops singing in the pot is practicing precision.',
      },
      {
        id: 'sec-interview-2',
        heading: 'Cooking Without Turning Tradition Into Costume',
        paragraphs: [
          'Her editorial rule for Saffron & Ash is simple: write recipes so someone in Nairobi, Accra, London, or Toronto can cook them reliably on Tuesday night, while keeping the soul of the dish intact. That means testing exact gram weights alongside traditional cues—what the oil smells like, how tomatoes collapse, when smoke turns sweet.',
        ],
        figure: {
          figureNumber: 'Fig. 2',
          image: {
            src: '/src/assets/images/dish_nyama_choma_sukuma_1796923184169.jpg',
            alt: 'Charred rosemary nyama choma ribs with vibrant sautéed sukuma wiki and blistered tomatoes',
            caption: 'Rosemary-charred ribs paired with crisp-tender sukuma wiki and roasted tomatoes.',
            plateMotif: 'hearth',
            treatment: 'three-quarter',
            credit: 'Saffron & Ash Original Commission',
            license: 'Publication Original',
          },
        },
      },
    ],
    relatedRecipeSlugs: [
      'rosemary-nyama-choma-ribs-sukuma-wiki',
      'githeri-charred-corn-kidney-bean-stew',
    ],
    status: 'published',
  },
  {
    id: 'art-photo-essay-morning-light',
    slug: 'morning-table-study-chai-citrus-and-warm-dough',
    title: 'The Morning Table: Studies in Chai, Citrus, and Warm Dough',
    subtitle:
      'A visual portfolio examining breakfast rituals across Mombasa, Lisbon, and Kyoto—where heat, steam, and sugar meet quiet daylight.',
    excerpt:
      'An image-led photographic study of morning cooking: crisp cardamom pastry triangles, browned spelt crusts, and the stillness before the day begins.',
    category: 'Photography Essay',
    layoutKind: 'photo-essay',
    isPhotographyFeature: true,
    authorId: 'chef-clara-lindqvist',
    publishedAt: '2026-12-04',
    readingTimeMinutes: 4,
    season: 'Winter',
    heroImage: {
      src: '/src/assets/images/dish_kenyan_masala_chai_cup_1796923949206.jpg',
      alt: 'Steaming ceramic cup of Kenyan masala chai beside whole green cardamom pods and ginger in crisp morning light',
      caption: 'Plate 01 — Freshly steeped Kenyan black tea, milk, ginger, and crushed cardamom.',
      plateMotif: 'vessel',
      treatment: 'three-quarter',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    leadParagraph:
      'Morning light is less forgiving than evening candlelight; it catches every flour flake, sugar crystal, and hairline crack in handmade stoneware. Across four winter mornings in our test kitchen, we photographed dishes built strictly for the first two hours after sunrise.',
    sections: [
      {
        id: 'sec-photo-citrus',
        heading: 'Caramelization Without Gloss',
        paragraphs: [
          'The most expressive baking photography resists artificial gloss. When thinly sliced Meyer lemons bake directly atop a spelt crust, their rinds wrinkle, darken at the edges, and release bitter-sweet oils into the pastry rim.',
        ],
        figure: {
          figureNumber: 'Plate 02',
          image: {
            src: '/src/assets/images/dish_sourdough_citrus_tart_1796923184203.jpg',
            alt: 'Overhead photograph of a caramelized Meyer lemon spelt tart on parchment and dark walnut',
            caption: 'Caramelized Meyer lemon wheels baked in a crisp whole-grain spelt shell with fresh thyme.',
            plateMotif: 'citrus',
            treatment: 'overhead',
            credit: 'Saffron & Ash Original Commission',
            license: 'Publication Original',
          },
        },
      },
      {
        id: 'sec-photo-aubergine',
        heading: 'Savory Mornings, Warm Rice',
        paragraphs: [
          'Not every morning table belongs to pastry. In Kyoto and Melbourne alike, warm steamed rice topped with lacquered miso aubergine and crispy shallots answers cold air with grounded savoriness.',
        ],
        figure: {
          figureNumber: 'Plate 03',
          image: {
            src: '/src/assets/images/dish_miso_roasted_aubergine_1796923184640.jpg',
            alt: 'Lacquered white miso aubergine over steamed rice with crisp shallots and scallions',
            caption: 'Plate 03 — White miso roasted aubergine with crispy fried shallots and toasted sesame.',
            plateMotif: 'aubergine',
            treatment: 'three-quarter',
            credit: 'Saffron & Ash Original Commission',
            license: 'Publication Original',
          },
        },
      },
    ],
    relatedRecipeSlugs: [
      'cardamom-mandazi-spiced-masala-chai',
      'caramelized-meyer-lemon-spelt-tart',
      'white-miso-sesame-glazed-aubergine',
    ],
    status: 'published',
  },
  {
    id: 'art-west-african-fonio',
    slug: 'the-quiet-return-of-fonio-west-africas-oldest-grain',
    title: 'The Quiet Return of Fonio, West Africa’s Oldest Cultivated Grain',
    subtitle:
      'Tiny, drought-resilient, and nutty—how a centuries-old savannah grain cooks in eight minutes and carries smoky pepper stews effortlessly.',
    excerpt:
      'Why chefs from Accra to London are replacing refined rice in weeknight pots with fonio, and how to steam it so every grain stays distinct.',
    category: 'Ingredient Dispatch',
    layoutKind: 'culture-story',
    authorId: 'chef-kofi-mensah',
    publishedAt: '2026-11-10',
    readingTimeMinutes: 5,
    season: 'Autumn',
    heroImage: {
      src: '/src/assets/images/dish_jollof_fonio_peppers_1796923903855.jpg',
      alt: 'West African smoky red pepper jollof fonio topped with caramelized sweet plantains and thyme',
      caption: 'Steamed fonio grains tossed in reduced tomato-pepper soffrito with sweet plantains.',
      plateMotif: 'grains',
      treatment: 'three-quarter',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    leadParagraph:
      'Hold a pinch of raw fonio in your palm and it looks almost like golden sand. Yet once rinsed, steamed, and fluffed with olive oil or roasted tomato-pepper base, each minuscule seed swells into something closer to wild thyme-scented couscous—naturally gluten-free and deeply rooted in Sahelian agriculture.',
    sections: [
      {
        id: 'sec-fonio-water',
        heading: 'Less Water, More Steam',
        paragraphs: [
          'The most common mistake first-time cooks make with fonio is treating it like white rice. Because the grains are so fine, excess water turns the pot gluey. Use roughly a 1:1.5 ratio of grain to simmering tomato-pepper broth, cover tightly off-heat after three minutes, and let trapped steam finish the job.',
        ],
        pullQuote:
          'When you steam fonio over a deeply reduced pepper sofrito, it absorbs smoke without surrendering its light, sandy bounce.',
      },
    ],
    relatedRecipeSlugs: ['jollof-fonio-smoked-tomato-peppers'],
    status: 'published',
  },
  {
    id: 'art-fermentation-weeknight',
    slug: 'why-white-miso-belongs-in-your-winter-roasting-pan',
    title: 'Why White Miso Belongs in Your Winter Roasting Pan',
    subtitle:
      'Moving beyond soup: using mellow fermented koji paste to lacquer root vegetables, aubergines, and bitter greens in under thirty minutes.',
    excerpt:
      'A practical guide to balancing white miso with mirin, rice vinegar, and sesame oil so weeknight roasting delivers restaurant-grade caramelization.',
    category: 'Technique & Pantry',
    layoutKind: 'seasonal-dispatch',
    authorId: 'chef-mei-ling-sato',
    publishedAt: '2026-12-01',
    readingTimeMinutes: 5,
    season: 'Winter',
    heroImage: {
      src: '/src/assets/images/chef_meiling_ferment_studio_1796923950355.jpg',
      alt: 'Chef Mei-Ling Sato working with stoneware fermentation crocks of white miso in a bright studio',
      caption: 'Inside Mei-Ling Sato’s miso fermentation studio prior to winter vegetable roasting.',
      plateMotif: 'aubergine',
      treatment: 'portrait',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    leadParagraph:
      'White miso (shiro miso) carries a high proportion of sweet rice koji relative to soybeans, which means it ferments quickly into a pale, almost buttery paste with gentle salinity. Whisked with mirin and toasted sesame oil, it becomes an instant glaze—provided you respect its sugars.',
    sections: [
      {
        id: 'sec-miso-timing',
        heading: 'Timing the Broil',
        paragraphs: [
          'Because rice koji leaves abundant simple sugars in the paste, miso caramelizes rapidly at high heat. Roast vegetables tender in neutral oil first, then brush the glaze across the scored surface only for the last two to three minutes under the broiler.',
        ],
      },
    ],
    relatedRecipeSlugs: ['white-miso-sesame-glazed-aubergine'],
    status: 'published',
  },
  {
    id: 'art-levantine-bread-dairy',
    slug: 'strained-yogurt-wild-thyme-and-cast-iron-flatbread',
    title: 'Strained Yogurt, Wild Thyme, and the Cast-Iron Flatbread',
    subtitle:
      'How an overnight cheesecloth drain and a dry cast-iron pan bring the rhythm of a Levantine bakery into an ordinary apartment kitchen.',
    excerpt:
      'Making labneh at home takes two ingredients and patience; pairing it with blistered zaatar bread and warm figs makes lunch feel ceremonial.',
    category: 'Seasonal Dispatch',
    layoutKind: 'seasonal-dispatch',
    authorId: 'chef-tariq-al-mansoor',
    publishedAt: '2026-11-22',
    readingTimeMinutes: 5,
    season: 'Autumn',
    heroImage: {
      src: '/src/assets/images/dish_zaatar_flatbread_labneh_1796923905390.jpg',
      alt: 'Blistered cast-iron flatbread spread with thick labneh, olive oil, wild zaatar, and figs',
      caption: 'Cast-iron blistered dough spread with strained yogurt, wild zaatar, and fresh black figs.',
      plateMotif: 'mortar',
      treatment: 'overhead',
      credit: 'Saffron & Ash Original Commission',
      license: 'Publication Original',
    },
    leadParagraph:
      'Labneh asks for almost nothing from you: stir good sea salt into full-fat plain yogurt, tip it into cheesecloth suspended over a bowl, and let gravity work overnight. By morning you have a cool, spreadable cream dense enough to hold pools of green olive oil.',
    sections: [
      {
        id: 'sec-skillet-blister',
        heading: 'The Blister Point',
        paragraphs: [
          'Heat your cast-iron skillet until a flick of water dances immediately across the iron. Lay rolled dough onto the dry surface; within forty seconds, steam trapped inside will raise dark mahogany blisters across the underside.',
        ],
      },
    ],
    relatedRecipeSlugs: [
      'labneh-zaatar-flatbread-roasted-figs',
      'crispy-chickpea-tahini-herb-bowl',
    ],
    status: 'published',
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}
