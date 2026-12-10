import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { BRAND_CONFIG, CATEGORY_DEFINITIONS } from '@/src/lib/config/site';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { EditorialMedia } from '@/src/components/shared/EditorialMedia';
import { RecipeCard } from '@/src/components/recipes/RecipeCard';
import { StoryCard } from '@/src/components/editorial/StoryCard';
import { NewsletterForm } from '@/src/components/forms/NewsletterForm';

export function HomePage() {
  const navigate = useNavigate();
  const [quickQuery, setQuickQuery] = useState('');
  const [popularTab, setPopularTab] = useState<string>('all');

  usePageSeo({
    title: `${BRAND_CONFIG.name} — Culinary Culture, Recipes & Kitchen Craft`,
    description:
      'An independent digital culinary magazine celebrating Kenyan and East African food traditions alongside global recipes, cooking guides, and chef profiles.',
  });

  const recipes = editorialRepository.getRecipes();
  const articles = editorialRepository.getArticles();
  const cuisines = editorialRepository.getCuisines();
  const chefs = editorialRepository.getChefs();
  const techniques = editorialRepository.getTechniques();
  const ingredients = editorialRepository.getIngredients();
  const equipment = editorialRepository.getEquipment();

  const leadArticle = articles.find((a) => a.featuredLead) ?? articles[0];
  const leadAuthor = editorialRepository.getChefById(leadArticle.authorId);
  const secondaryArticles = articles.filter((a) => a.id !== leadArticle.id).slice(0, 3);
  const photoFeatureArticle = articles.find((a) => a.isPhotographyFeature) ?? articles[2];
  const leadChef = chefs[0];

  const todaysInspiration = useMemo(() => {
    return recipes
      .filter((r) => r.featuredOnHome && r.image.src !== leadArticle.heroImage.src)
      .slice(0, 4);
  }, [recipes, leadArticle.heroImage.src]);

  const seasonalArticles = useMemo(() => {
    const used = new Set<string>(
      [
        leadArticle.heroImage.src,
        leadChef.portrait.src,
        ...todaysInspiration.map((r) => r.image.src),
      ].filter((s): s is string => Boolean(s)),
    );
    return articles
      .filter(
        (a) =>
          a.id !== leadArticle.id &&
          a.id !== photoFeatureArticle.id &&
          (!a.heroImage.src || !used.has(a.heroImage.src)),
      )
      .slice(0, 3);
  }, [articles, leadArticle.id, leadArticle.heroImage.src, leadChef.portrait.src, photoFeatureArticle.id, todaysInspiration]);

  const popularFiltered = useMemo(() => {
    const sorted = [...recipes].sort((a, b) => b.popularityScore - a.popularityScore);
    if (popularTab === 'kenyan') {
      return sorted.filter((r) => r.cuisineSlug === 'kenyan-east-african').slice(0, 3);
    }
    if (popularTab === 'quick-meals') {
      return sorted.filter((r) => r.categories.includes('quick-meals')).slice(0, 3);
    }
    if (popularTab === 'vegan') {
      return sorted.filter((r) => r.categories.includes('vegan')).slice(0, 3);
    }
    if (popularTab === 'baking') {
      return sorted.filter((r) => r.categories.includes('baking')).slice(0, 3);
    }
    const usedAbove = new Set<string>(
      [
        leadArticle.heroImage.src,
        ...todaysInspiration.map((r) => r.image.src),
        ...seasonalArticles.map((a) => a.heroImage.src),
      ].filter((s): s is string => Boolean(s)),
    );
    const freshPopular = sorted.filter((r) => !r.image.src || !usedAbove.has(r.image.src));
    return (freshPopular.length >= 6 ? freshPopular : sorted).slice(0, 6);
  }, [recipes, popularTab, leadArticle.heroImage.src, todaysInspiration, seasonalArticles]);

  function handleSearchSubmit(e: React.FormEvent) {
    e.preventDefault();
    const q = quickQuery.trim();
    navigate(q ? `/recipes?q=${encodeURIComponent(q)}` : '/recipes');
  }

  return (
    <div>
      {/* Editorial Issue Strip & Quick Discovery */}
      <section className="border-b border-[#eae6dd] bg-[#fcfbf8]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-3.5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-[#635f57]">
            <span className="font-mono uppercase tracking-[0.14em] text-[#1f1e1c]">
              {BRAND_CONFIG.edition}
            </span>
            <span aria-hidden="true">·</span>
            <span>{BRAND_CONFIG.editorialCity}</span>
            <span aria-hidden="true">·</span>
            <span>East African &amp; Global Kitchens</span>
          </div>

          <form onSubmit={handleSearchSubmit} className="flex w-full max-w-md items-center gap-2">
            <label htmlFor="home-quick-search" className="sr-only">
              Search recipes and ingredients
            </label>
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#7a746a]" />
              <input
                id="home-quick-search"
                type="search"
                value={quickQuery}
                onChange={(e) => setQuickQuery(e.target.value)}
                placeholder="Search recipes, cardamom, miso, nyama choma..."
                className="w-full border border-[#e2ddd2] bg-white py-1.5 pl-8 pr-3 text-xs text-[#1f1e1c] placeholder:text-[#8c857b]"
              />
            </div>
            <button
              type="submit"
              className="border border-[#156237] bg-[#156237] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#0f4d2a] whitespace-nowrap shrink-0"
            >
              Search
            </button>
          </form>
        </div>
      </section>

      {/* B. Main Editorial Feature — 3-Tier Magazine Front Page */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
          <div className="lg:col-span-8">
            <Link to={`/stories/${leadArticle.slug}`} className="group block">
              <EditorialMedia
                media={leadArticle.heroImage}
                title={leadArticle.title}
                aspectClass="aspect-[16/9]"
                priority
              />
            </Link>
            <div className="mt-6">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#5c5850]">
                <span className="font-semibold uppercase tracking-[0.14em] text-[#14532d]">
                  {leadArticle.category}
                </span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.publishedAt}</span>
                <span aria-hidden="true">·</span>
                <span>{leadArticle.readingTimeMinutes} min read</span>
                {leadAuthor && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>By {leadAuthor.name}</span>
                  </>
                )}
              </div>
              <h1 className="mt-3 font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-[#161614] sm:text-5xl lg:text-[3.35rem]">
                <Link
                  to={`/stories/${leadArticle.slug}`}
                  className="hover:text-[#14532d] transition-colors"
                >
                  {leadArticle.title}
                </Link>
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#5c5850] sm:text-lg">
                {leadArticle.subtitle}
              </p>
              <Link
                to={`/stories/${leadArticle.slug}`}
                className="mt-5 inline-flex items-center gap-2 border-b border-[#161614] pb-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#161614] hover:border-[#14532d] hover:text-[#14532d]"
              >
                <span>Read the Feature Essay</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* Secondary Dispatches Column */}
          <aside className="flex flex-col justify-between border-t border-[#e2ded4] pt-6 lg:col-span-4 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#5c5850]">
                In This Issue
              </p>
              <div className="mt-5 divide-y divide-[#e2ded4]">
                {secondaryArticles.map((article) => (
                  <div key={article.id} className="py-4 first:pt-0">
                    <StoryCard article={article} variant="compact" />
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-8 border border-[#eae6dd] bg-[#fcfbf8] p-5">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#156237]">
                Explore by Category
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                {CATEGORY_DEFINITIONS.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/${cat.slug}`}
                    className="text-[#1f1e1c] hover:text-[#156237] hover:underline"
                  >
                    {cat.label}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* C. Today's Culinary Inspiration */}
      <section className="border-t border-[#e2ded4] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 border-b border-[#e2ded4] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
                Today’s Culinary Inspiration
              </p>
              <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#161614] sm:text-4xl">
                From the Test Kitchen Table
              </h2>
            </div>
            <Link
              to="/recipes"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#161614] hover:text-[#14532d]"
            >
              <span>Browse All {recipes.length} Recipes</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {todaysInspiration.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* D. Seasonal Editorial Stories */}
      <section className="border-t border-[#e2ded4] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 border-b border-[#e2ded4] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
                Editorial Journal
              </p>
              <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#161614] sm:text-4xl">
                Seasonal Stories &amp; Pantry Dispatches
              </h2>
            </div>
            <Link
              to="/stories"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#161614] hover:text-[#14532d]"
            >
              <span>All Stories</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {seasonalArticles.slice(0, 3).map((article) => (
              <StoryCard key={article.id} article={article} />
            ))}
          </div>
        </div>
      </section>

      {/* E. Popular Recipes with Interactive Filtering */}
      <section className="border-t border-[#e2ded4] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-5 border-b border-[#e2ded4] pb-5 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
                Reader Favorites
              </p>
              <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#161614] sm:text-4xl">
                Tested Dishes to Cook Now
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-1 border border-[#eae6dd] bg-[#faf9f6] p-1">
              {[
                { id: 'all', label: 'All Popular' },
                { id: 'kenyan', label: 'Kenyan & East African' },
                { id: 'quick-meals', label: 'Quick Meals' },
                { id: 'vegan', label: 'Vegan' },
                { id: 'baking', label: 'Baking' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPopularTab(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    popularTab === tab.id
                      ? 'bg-white text-[#156237] shadow-2xs ring-1 ring-[#eae6dd]'
                      : 'text-[#635f57] hover:text-[#1f1e1c]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {popularFiltered.map((recipe) => (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ))}
          </div>
        </div>
      </section>

      {/* F. Food Photography Feature — Sunlit Gallery Edition */}
      <section className="border-t border-[#eae6dd] bg-[#fcfbf8] py-16 text-[#1f1e1c]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#156237]">
                Visual Portfolio
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-semibold leading-tight text-[#1f1e1c]">
                {photoFeatureArticle.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#635f57]">
                {photoFeatureArticle.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Link
                  to={`/stories/${photoFeatureArticle.slug}`}
                  className="border border-[#156237] bg-[#156237] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#0f4d2a]"
                >
                  View Photo Essay
                </Link>
                <Link
                  to="/photography"
                  className="border border-[#dcd7cb] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1f1e1c] transition-colors hover:border-[#1f1e1c]"
                >
                  Photography Index
                </Link>
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              <Link
                to={`/stories/${photoFeatureArticle.slug}`}
                className="group block border border-[#eae6dd] bg-white p-2.5"
              >
                <EditorialMedia
                  media={{
                    src: '/src/assets/images/dish_kenyan_masala_chai_cup_1796923949206.jpg',
                    alt: 'Steaming ceramic mug of Kenyan spiced masala chai with cardamom pods and fresh ginger in morning daylight',
                    plateMotif: 'vessel',
                    treatment: 'three-quarter',
                    credit: 'Saffron & Ash',
                    license: 'Original',
                  }}
                  aspectClass="aspect-[4/3]"
                />
              </Link>
              <Link
                to={`/stories/${photoFeatureArticle.slug}`}
                className="group block border border-[#eae6dd] bg-white p-2.5"
              >
                <EditorialMedia
                  media={{
                    src: '/src/assets/images/chef_tariq_levantine_bakery_1796923953780.jpg',
                    alt: 'Chef Tariq Al-Mansoor stretching flatbread dough beside olive oil and wild zaatar in a sunlit bakery',
                    plateMotif: 'mortar',
                    treatment: 'portrait',
                    credit: 'Saffron & Ash',
                    license: 'Original',
                  }}
                  aspectClass="aspect-[4/3]"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* G. Chef Stories */}
      <section className="border-t border-[#eae6dd] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <Link to={`/chefs/${leadChef.slug}`} className="group block">
                <EditorialMedia
                  media={leadChef.portrait}
                  title={leadChef.name}
                  aspectClass="aspect-[3/4]"
                />
              </Link>
            </div>
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#156237]">
                Kitchen Voices &amp; Contributors
              </p>
              <h2 className="mt-2 font-editorial text-4xl font-semibold text-[#1f1e1c]">
                {leadChef.name}: {leadChef.city}
              </h2>
              <p className="mt-2 text-sm font-medium text-[#635f57]">{leadChef.role}</p>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#635f57]">
                {leadChef.biography}
              </p>
              <p className="mt-3 text-xs text-[#7a746a]">{leadChef.editorialNote}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to={`/chefs/${leadChef.slug}`}
                  className="border border-[#156237] bg-[#156237] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#0f4d2a]"
                >
                  Read Profile &amp; Recipes
                </Link>
                <Link
                  to="/chefs"
                  className="border border-[#dcd7cb] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#1f1e1c] hover:border-[#1f1e1c]"
                >
                  All {chefs.length} Contributors
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* H. Cooking Guides (Techniques, Ingredients, Equipment) */}
      <section className="border-t border-[#eae6dd] bg-[#fcfbf8] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="border-b border-[#eae6dd] pb-5">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#156237]">
              Kitchen Craft &amp; Reference
            </p>
            <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#1f1e1c] sm:text-4xl">
              Techniques, Ingredients &amp; Essential Tools
            </h2>
          </div>

          <div className="mt-8 grid gap-8 md:grid-cols-3">
            <div className="border border-[#dcd7cb] bg-white p-6">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#5c5850]">
                01 · {techniques.length} Guides
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#161614]">
                Cooking Techniques
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5c5850]">
                From blooming whole pilau spices and gentle coconut braising to emulsifying tahini
                and handling whole-grain spelt pastry.
              </p>
              <Link
                to="/techniques"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#14532d] hover:underline"
              >
                <span>Explore Techniques</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="border border-[#dcd7cb] bg-white p-6">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#5c5850]">
                02 · {ingredients.length} Entries
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#161614]">
                Ingredients Encyclopedia
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5c5850]">
                Sourcing, storage, and honest substitutions for sukuma wiki, tamarind pulp, green
                cardamom, fonio, shiro miso, and zaatar.
              </p>
              <Link
                to="/ingredients"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#14532d] hover:underline"
              >
                <span>Browse Ingredients</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="border border-[#dcd7cb] bg-white p-6">
              <p className="text-xs font-mono uppercase tracking-[0.14em] text-[#5c5850]">
                03 · {equipment.length} Reviews
              </p>
              <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#161614]">
                Kitchen &amp; Equipment
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5c5850]">
                What actually matters in a granite mortar and pestle, cast-iron skillet, precision
                gram scale, and enameled Dutch oven.
              </p>
              <Link
                to="/equipment"
                className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#14532d] hover:underline"
              >
                <span>Read Equipment Guides</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* I. Global Cuisine Discovery */}
      <section className="border-t border-[#e2ded4] bg-white py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 border-b border-[#e2ded4] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
                Regional Pantry Atlas
              </p>
              <h2 className="mt-1 font-editorial text-3xl font-semibold text-[#161614] sm:text-4xl">
                Global Cuisines, Led by East Africa
              </h2>
            </div>
            <Link
              to="/cuisines"
              className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#161614] hover:text-[#14532d]"
            >
              <span>All {cuisines.length} Cuisines</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {cuisines.map((cuisine) => (
              <Link
                key={cuisine.slug}
                to={`/cuisines/${cuisine.slug}`}
                className="group border border-[#eae6dd] bg-[#fcfbf8] p-6 transition-colors hover:border-[#156237]"
              >
                <p className="text-xs font-medium text-[#14532d]">{cuisine.region}</p>
                <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#161614] group-hover:text-[#14532d]">
                  {cuisine.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#5c5850]">{cuisine.summary}</p>
                <p className="mt-4 text-xs font-medium text-[#161614] underline">
                  Explore pantry &amp; recipes
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* J. Newsletter Subscription */}
      <section className="border-t border-[#e2ded4] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <NewsletterForm />
        </div>
      </section>
    </div>
  );
}
