import { Link } from 'react-router-dom';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { EditorialMedia } from '@/src/components/shared/EditorialMedia';

const GALLERY_PLATES = [
  {
    src: '/src/assets/images/hero_swahili_feast_1796923183547.jpg',
    title: 'Coastal Swahili Supper',
    caption: 'Coconut-braised red snapper, blistered chapati, and green mango pickle in morning window light.',
    storySlug: 'tides-of-cardamom-and-coconut-along-the-swahili-coast',
    aspect: 'aspect-[16/9]',
  },
  {
    src: '/src/assets/images/dish_nyama_choma_sukuma_1796923184169.jpg',
    title: 'Highland Fire & Greens',
    caption: 'Rosemary-charred ribs alongside wilted sukuma wiki and blistered heirloom tomatoes.',
    storySlug: 'smoke-patience-and-sukuma-inside-a-nairobi-wood-kitchen',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_cardamom_mandazi_chai_1796923183770.jpg',
    title: 'Morning Cardamom & Dough',
    caption: 'Golden demerara-dusted mandazi triangles and green cardamom pods on pale limestone.',
    storySlug: 'morning-table-study-chai-citrus-and-warm-dough',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_kenyan_masala_chai_cup_1796923949206.jpg',
    title: 'Single-Pot Masala Chai',
    caption: 'Steaming Kenyan highland black tea steeped directly with milk, ginger, and crushed cardamom.',
    storySlug: 'morning-table-study-chai-citrus-and-warm-dough',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_miso_roasted_aubergine_1796923184640.jpg',
    title: 'Fermented Glaze Study',
    caption: 'Broiled shiro miso aubergine with crisp shallots over steamed short-grain rice.',
    storySlug: 'why-white-miso-belongs-in-your-winter-roasting-pan',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_sourdough_citrus_tart_1796923184203.jpg',
    title: 'Winter Citrus & Spelt',
    caption: 'Caramelized Meyer lemon slices baked in whole-grain spelt pastry with fresh thyme.',
    storySlug: 'morning-table-study-chai-citrus-and-warm-dough',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/chef_nairobi_kitchen_1796923186199.jpg',
    title: 'At the Nairobi Hearth',
    caption: 'Amina Mwangi plating wood-fired coastal herbs during evening prep in Nairobi.',
    storySlug: 'smoke-patience-and-sukuma-inside-a-nairobi-wood-kitchen',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/src/assets/images/chef_kofi_grain_kitchen_1796923952828.jpg',
    title: 'Sifting Heirloom Fonio',
    caption: 'Kofi Mensah inspecting golden West African fonio grains in sunlit workspace.',
    storySlug: 'the-quiet-return-of-fonio-west-africas-oldest-grain',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/src/assets/images/chef_meiling_ferment_studio_1796923950355.jpg',
    title: 'The Koji & Miso Bench',
    caption: 'Mei-Ling Sato tending small-batch stoneware fermentation crocks.',
    storySlug: 'why-white-miso-belongs-in-your-winter-roasting-pan',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/src/assets/images/chef_tariq_levantine_bakery_1796923953780.jpg',
    title: 'Stretching Hearth Dough',
    caption: 'Tariq Al-Mansoor shaping olive-oil flatbreads before cast-iron blistering.',
    storySlug: 'strained-yogurt-wild-thyme-and-cast-iron-flatbread',
    aspect: 'aspect-[3/4]',
  },
  {
    src: '/src/assets/images/dish_kenyan_beef_pilau_1796923902712.jpg',
    title: 'Coastal Spice & Basmati',
    caption: 'Swahili beef pilau infused with whole green cardamom pods, cinnamon bark, and cloves.',
    storySlug: 'tides-of-cardamom-and-coconut-along-the-swahili-coast',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_githeri_corn_beans_1796923948742.jpg',
    title: 'Highland Corn & Beans',
    caption: 'Fire-blistered sweet corn kernels simmered with red kidney beans and rosemary.',
    storySlug: 'smoke-patience-and-sukuma-inside-a-nairobi-wood-kitchen',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_jollof_fonio_peppers_1796923903855.jpg',
    title: 'Savannah Grain & Smoke',
    caption: 'Steamed West African fonio finished with sweet caramelized plantain and roasted chili.',
    storySlug: 'the-quiet-return-of-fonio-west-africas-oldest-grain',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_zaatar_flatbread_labneh_1796923905390.jpg',
    title: 'Cast-Iron Blister & Labneh',
    caption: 'Strained yogurt, cold-pressed olive oil, wild zaatar, and figs on crisp hearth bread.',
    storySlug: 'strained-yogurt-wild-thyme-and-cast-iron-flatbread',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_chickpea_tahini_bowl_1796923948625.jpg',
    title: 'Whipped Sesame & Herbs',
    caption: 'Crisp skillet chickpeas with sliced cucumber, flat-leaf parsley, and lemon tahini.',
    storySlug: 'strained-yogurt-wild-thyme-and-cast-iron-flatbread',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_hibiscus_tamarind_spritz_1796923903650.jpg',
    title: 'Ruby Karkadeh & Tamarind',
    caption: 'Afternoon sunlight through steeped hibiscus, tamarind pulp, fresh ginger, and lime.',
    storySlug: 'tides-of-cardamom-and-coconut-along-the-swahili-coast',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_brown_butter_cookies_1796923904659.jpg',
    title: 'Sesame & Brown Butter',
    caption: 'Cardamom tahini cookies rolled in toasted white and black sesame seeds on parchment.',
    storySlug: 'morning-table-study-chai-citrus-and-warm-dough',
    aspect: 'aspect-[4/3]',
  },
  {
    src: '/src/assets/images/dish_plantain_tostadas_1796923904768.jpg',
    title: 'Corn Masa & Sweet Plantain',
    caption: 'Crisp tostadas layered with cumin black beans, caramelized plantains, and pickled onion.',
    storySlug: 'the-quiet-return-of-fonio-west-africas-oldest-grain',
    aspect: 'aspect-[4/3]',
  },
];

export function PhotographyPage() {
  usePageSeo({
    title: 'Food Photography Stories',
    description:
      'An image-led photographic exhibition of dishes, kitchens, and ingredients commissioned for Saffron & Ash.',
  });

  const photoEssays = editorialRepository
    .getArticles()
    .filter((a) => a.heroImage.src);

  return (
    <div className="bg-white text-[#1f1e1c]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <Breadcrumbs items={[{ label: 'Food Photography' }]} />

        <div className="border-b border-[#eae6dd] pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#156237]">
            Visual Monograph
          </p>
          <h1 className="mt-2 font-editorial text-4xl font-semibold text-[#1f1e1c] sm:text-6xl">
            Food as Still Life &amp; Documentary Craft
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#635f57]">
            Bright natural window daylight, handmade stoneware, and unhurried plates photographed
            across all {GALLERY_PLATES.length} commissioned plates for Saffron &amp; Ash.
          </p>
        </div>

        <div className="mt-12 grid gap-10 md:grid-cols-2">
          {GALLERY_PLATES.map((plate, index) => (
            <figure
              key={plate.src}
              className={index === 0 ? 'md:col-span-2' : ''}
            >
              <Link
                to={`/stories/${plate.storySlug}`}
                className="group block border border-[#eae6dd] bg-[#fcfbf8] p-2.5 transition-colors hover:border-[#156237]"
              >
                <EditorialMedia
                  media={{
                    src: plate.src,
                    alt: plate.caption,
                    plateMotif: 'botanical',
                    treatment: 'documentary',
                    credit: 'Saffron & Ash',
                    license: 'Original',
                  }}
                  aspectClass={plate.aspect}
                  priority={index === 0}
                />
              </Link>
              <figcaption className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <span className="font-mono text-xs text-[#7a746a]">
                    Plate {String(index + 1).padStart(2, '0')} —{' '}
                  </span>
                  <span className="font-editorial text-xl font-semibold text-[#1f1e1c]">
                    {plate.title}
                  </span>
                  <p className="mt-1 text-xs text-[#635f57]">{plate.caption}</p>
                </div>
                <Link
                  to={`/stories/${plate.storySlug}`}
                  className="text-xs font-medium text-[#156237] underline hover:text-[#0f4d2a] whitespace-nowrap shrink-0"
                >
                  Read Story →
                </Link>
              </figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-14 border-t border-[#eae6dd] pt-8 text-xs text-[#635f57]">
          All {photoEssays.length} featured photography essays link directly to their tested
          recipes and original editorial reporting.
        </div>
      </div>
    </div>
  );
}
