import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Bookmark, ChefHat, Minus, Plus, ShoppingBag } from 'lucide-react';
import { editorialRepository } from '@/src/lib/repositories/editorialRepository';
import {
  buildBreadcrumbJsonLd,
  buildRecipeJsonLd,
  usePageSeo,
} from '@/src/lib/seo/metadata';
import { formatMinutes, scaleIngredient } from '@/src/lib/utils/measurements';
import { useReader } from '@/src/context/ReaderContext';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { EditorialMedia } from '@/src/components/shared/EditorialMedia';
import { ShareMenu } from '@/src/components/shared/ShareMenu';
import { RecipeCard } from '@/src/components/recipes/RecipeCard';
import { CookingModeModal } from '@/src/components/recipes/CookingModeModal';
import { NotFoundPage } from '@/src/pages/NotFoundPage';

export function RecipeDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const recipe = slug ? editorialRepository.getRecipeBySlug(slug) : undefined;

  const {
    isRecipeSaved,
    toggleSaveRecipe,
    addIngredientsToList,
    measurementSystem,
    setMeasurementSystem,
  } = useReader();

  const [servings, setServings] = useState<number>(recipe?.servings ?? 4);
  const [checkedIngredientIds, setCheckedIngredientIds] = useState<string[]>([]);
  const [cookingModeOpen, setCookingModeOpen] = useState(false);

  useEffect(() => {
    if (recipe) {
      setServings(recipe.servings);
      setCheckedIngredientIds([]);
    }
  }, [recipe]);

  const author = recipe ? editorialRepository.getChefById(recipe.authorId) : undefined;

  const structuredData = useMemo(() => {
    if (!recipe) return undefined;
    return [
      buildRecipeJsonLd(recipe, author?.name ?? 'Saffron & Ash Kitchen'),
      buildBreadcrumbJsonLd([
        { name: 'Home', path: '/' },
        { name: 'Recipes', path: '/recipes' },
        { name: recipe.title, path: `/recipes/${recipe.slug}` },
      ]),
    ];
  }, [recipe, author]);

  usePageSeo({
    title: recipe ? recipe.title : 'Recipe Not Found',
    description: recipe
      ? recipe.description
      : 'The requested recipe could not be located in our editorial archive.',
    structuredData,
  });

  if (!recipe) {
    return <NotFoundPage />;
  }

  const saved = isRecipeSaved(recipe.id);

  const relatedRecipes = editorialRepository
    .getRecipes()
    .filter(
      (candidate) =>
        candidate.id !== recipe.id &&
        (candidate.cuisineSlug === recipe.cuisineSlug ||
          candidate.categories.some((c) => recipe.categories.includes(c))),
    )
    .slice(0, 3);

  function toggleIngredientCheck(id: string) {
    setCheckedIngredientIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  function handleAddIngredientsToShoppingList() {
    if (!recipe) return;
    const toAdd = recipe.ingredients
      .filter((ing) => !checkedIngredientIds.includes(ing.id))
      .map((ing) => {
        const scaled = scaleIngredient(ing, recipe.servings, servings, measurementSystem);
        return {
          name: ing.name,
          quantity: scaled.scaledNumeric,
          unit: scaled.unitText,
          aisle: ing.aisle,
          recipeSlug: recipe.slug,
          recipeTitle: recipe.title,
        };
      });
    addIngredientsToList(toAdd);
  }

  return (
    <article className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs
        items={[
          { label: 'Recipes', to: '/recipes' },
          { label: recipe.cuisineName, to: `/cuisines/${recipe.cuisineSlug}` },
          { label: recipe.title },
        ]}
      />

      {/* Recipe Header */}
      <header className="grid gap-8 border-b border-[#e2ded4] pb-10 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#5c5850]">
            <Link
              to={`/cuisines/${recipe.cuisineSlug}`}
              className="font-semibold uppercase tracking-[0.14em] text-[#14532d] hover:underline"
            >
              {recipe.cuisineName}
            </Link>
            <span aria-hidden="true">·</span>
            <span>{recipe.mealType}</span>
            <span aria-hidden="true">·</span>
            <span>{recipe.difficulty}</span>
          </div>

          <h1 className="mt-3 font-editorial text-4xl font-semibold leading-[1.1] text-[#161614] sm:text-5xl">
            {recipe.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-[#5c5850] sm:text-lg">
            {recipe.subtitle}
          </p>

          {author && (
            <p className="mt-4 text-xs text-[#5c5850]">
              Developed by{' '}
              <Link to={`/chefs/${author.slug}`} className="font-semibold text-[#161614] hover:underline">
                {author.name}
              </Link>{' '}
              · Published {recipe.publishedAt}
            </p>
          )}

          {/* Timing & Metadata Strip */}
          <dl className="mt-6 grid grid-cols-2 gap-4 border-y border-[#e2ded4] py-4 text-xs sm:grid-cols-4">
            <div>
              <dt className="text-[#6d675d]">Prep Time</dt>
              <dd className="mt-0.5 font-mono font-medium tabular-nums text-[#161614]">
                {formatMinutes(recipe.prepTimeMinutes)}
              </dd>
            </div>
            <div>
              <dt className="text-[#6d675d]">Cook Time</dt>
              <dd className="mt-0.5 font-mono font-medium tabular-nums text-[#161614]">
                {formatMinutes(recipe.cookTimeMinutes)}
              </dd>
            </div>
            <div>
              <dt className="text-[#6d675d]">Total Time</dt>
              <dd className="mt-0.5 font-mono font-medium tabular-nums text-[#161614]">
                {formatMinutes(recipe.totalTimeMinutes)}
              </dd>
            </div>
            <div>
              <dt className="text-[#6d675d]">Method</dt>
              <dd className="mt-0.5 font-medium text-[#161614]">{recipe.cookingMethod}</dd>
            </div>
          </dl>

          {/* Primary Actions */}
          <div className="mt-6 flex flex-wrap items-center gap-3 no-print">
            <button
              type="button"
              onClick={() => setCookingModeOpen(true)}
              className="inline-flex items-center gap-2 border border-[#14532d] bg-[#14532d] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#0f3f22]"
            >
              <ChefHat className="h-4 w-4" />
              <span>Start Cooking Mode</span>
            </button>

            <button
              type="button"
              aria-pressed={saved}
              onClick={() => toggleSaveRecipe(recipe.id, recipe.slug)}
              className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-medium transition-colors ${
                saved
                  ? 'border-[#161614] bg-[#161614] text-white'
                  : 'border-[#d6d0c4] bg-white text-[#161614] hover:border-[#161614]'
              }`}
            >
              <Bookmark className="h-3.5 w-3.5" fill={saved ? 'currentColor' : 'none'} />
              <span>{saved ? 'Saved in Recipe Box' : 'Save Recipe'}</span>
            </button>

            <ShareMenu title={recipe.title} showPrint />
          </div>
        </div>

        <div className="lg:col-span-6">
          <EditorialMedia
            media={recipe.image}
            title={recipe.title}
            subtitle={recipe.cuisineName}
            aspectClass="aspect-[4/3]"
            priority
          />
          {recipe.image.caption && (
            <p className="mt-2 font-editorial text-xs italic text-[#6d675d]">
              {recipe.image.caption}
            </p>
          )}
        </div>
      </header>

      {/* Dietary & Allergen Transparency Strip */}
      <div className="border-b border-[#e2ded4] py-4 text-xs text-[#5c5850]">
        <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
          {recipe.dietaryTags.length > 0 && (
            <p>
              <span className="font-semibold text-[#161614]">Dietary Profile:</span>{' '}
              {recipe.dietaryTags.join(' · ')}
            </p>
          )}
          <p>
            <span className="font-semibold text-[#161614]">Allergen Disclosure:</span>{' '}
            {recipe.allergenDisclosures.join(' ')}
          </p>
        </div>
      </div>

      {/* Main Recipe Body: Ingredients + Method */}
      <div className="mt-10 grid gap-12 lg:grid-cols-12">
        {/* Left Column: Ingredients & Controls */}
        <section aria-labelledby="ingredients-heading" className="lg:col-span-5">
          <div className="border border-[#dcd7cb] bg-white p-6">
            <div className="flex items-center justify-between border-b border-[#e2ded4] pb-4">
              <h2 id="ingredients-heading" className="font-editorial text-2xl font-semibold">
                Ingredients
              </h2>

              {/* Metric / Imperial Segmented Toggle */}
              <div
                role="group"
                aria-label="Measurement units"
                className="flex border border-[#d6d0c4] bg-[#faf9f6] p-0.5 text-xs no-print"
              >
                <button
                  type="button"
                  onClick={() => setMeasurementSystem('metric')}
                  className={`px-2.5 py-1 font-medium transition-colors ${
                    measurementSystem === 'metric'
                      ? 'bg-[#161614] text-white'
                      : 'text-[#5c5850] hover:text-[#161614]'
                  }`}
                >
                  Metric
                </button>
                <button
                  type="button"
                  onClick={() => setMeasurementSystem('imperial')}
                  className={`px-2.5 py-1 font-medium transition-colors ${
                    measurementSystem === 'imperial'
                      ? 'bg-[#161614] text-white'
                      : 'text-[#5c5850] hover:text-[#161614]'
                  }`}
                >
                  Imperial
                </button>
              </div>
            </div>

            {/* Serving Adjuster */}
            <div className="mt-4 flex items-center justify-between border-b border-[#e2ded4] pb-4 no-print">
              <span className="text-xs font-medium text-[#5c5850]">
                Yield ({recipe.servingLabel})
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Decrease servings"
                  onClick={() => setServings((s) => Math.max(1, s - 1))}
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#d6d0c4] bg-[#faf9f6] hover:border-[#161614]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[3rem] text-center font-mono text-sm font-semibold tabular-nums">
                  {servings}
                </span>
                <button
                  type="button"
                  aria-label="Increase servings"
                  onClick={() => setServings((s) => Math.min(24, s + 1))}
                  className="inline-flex h-8 w-8 items-center justify-center border border-[#d6d0c4] bg-[#faf9f6] hover:border-[#161614]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            {/* Checklist */}
            <ul className="mt-4 divide-y divide-[#efece4]">
              {recipe.ingredients.map((ing) => {
                const checked = checkedIngredientIds.includes(ing.id);
                const scaled = scaleIngredient(ing, recipe.servings, servings, measurementSystem);
                return (
                  <li key={ing.id} className="py-3">
                    <label className="flex cursor-pointer items-start gap-3 text-sm">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleIngredientCheck(ing.id)}
                        className="mt-1 h-4 w-4 shrink-0 accent-[#14532d]"
                      />
                      <span className={checked ? 'line-through text-[#8c857b]' : 'text-[#161614]'}>
                        {(scaled.quantityText || scaled.unitText) && (
                          <span className="font-mono font-medium tabular-nums">
                            {[scaled.quantityText, scaled.unitText].filter(Boolean).join(' ')}{' '}
                          </span>
                        )}
                        <span>{ing.name}</span>
                        {ing.preparation && (
                          <span className="text-[#5c5850]">, {ing.preparation}</span>
                        )}
                        {ing.optional && <span className="text-xs text-[#6d675d]"> (optional)</span>}
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={handleAddIngredientsToShoppingList}
              className="mt-6 flex w-full items-center justify-center gap-2 border border-[#161614] bg-[#faf9f6] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#161614] transition-colors hover:bg-[#161614] hover:text-white no-print"
            >
              <ShoppingBag className="h-4 w-4" />
              <span>
                Add {checkedIngredientIds.length > 0 ? 'Unchecked' : 'All'} to Shopping List
              </span>
            </button>
          </div>
        </section>

        {/* Right Column: Instructions & Notes */}
        <section aria-labelledby="method-heading" className="lg:col-span-7">
          <div className="flex items-center justify-between border-b border-[#e2ded4] pb-4">
            <h2 id="method-heading" className="font-editorial text-3xl font-semibold">
              Preparation &amp; Method
            </h2>
            <span className="text-xs font-mono text-[#5c5850] tabular-nums">
              {recipe.steps.length} steps
            </span>
          </div>

          <ol className="mt-6 space-y-8">
            {recipe.steps.map((step) => (
              <li key={step.stepNumber} className="border-b border-[#efece4] pb-7 last:border-b-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#5c5850]">
                  <span className="font-mono font-semibold text-[#14532d] tabular-nums">
                    Step {String(step.stepNumber).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{step.phase}</span>
                  {step.durationMinutes && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{step.durationMinutes} min</span>
                    </>
                  )}
                  {step.temperature && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span>{step.temperature}</span>
                    </>
                  )}
                </div>

                <h3 className="mt-1.5 font-editorial text-2xl font-semibold text-[#161614]">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-base leading-relaxed text-[#2c2a26]">
                  {step.instruction}
                </p>

                {step.tip && (
                  <p className="mt-3 border border-[#e2ded4] bg-[#f1efe9]/70 px-4 py-3 text-xs leading-relaxed text-[#5c5850]">
                    <span className="font-semibold text-[#161614]">Kitchen Note: </span>
                    {step.tip}
                  </p>
                )}
              </li>
            ))}
          </ol>

          {/* Notes, Substitutions, Storage & Serving */}
          <div className="mt-10 grid gap-6 border-t border-[#e2ded4] pt-8 sm:grid-cols-2">
            {recipe.notes.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
                  Cook’s Notes
                </h3>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#5c5850]">
                  {recipe.notes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              </div>
            )}

            {recipe.substitutions.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
                  Substitutions
                </h3>
                <ul className="mt-2 space-y-2 text-sm leading-relaxed text-[#5c5850]">
                  {recipe.substitutions.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>
            )}

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
                Storage Guidance
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5c5850]">{recipe.storageGuidance}</p>
            </div>

            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14532d]">
                Serving Suggestions
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5c5850]">
                {recipe.servingSuggestions}
              </p>
            </div>
          </div>
        </section>
      </div>

      {/* Related Recipes */}
      {relatedRecipes.length > 0 && (
        <section className="mt-16 border-t border-[#e2ded4] pt-12 no-print">
          <h2 className="font-editorial text-3xl font-semibold text-[#161614]">
            Cook Next from This Table
          </h2>
          <div className="mt-8 grid gap-8 md:grid-cols-3">
            {relatedRecipes.map((rel) => (
              <RecipeCard key={rel.id} recipe={rel} />
            ))}
          </div>
        </section>
      )}

      {cookingModeOpen && (
        <CookingModeModal
          recipe={recipe}
          servings={servings}
          measurementSystem={measurementSystem}
          onClose={() => setCookingModeOpen(false)}
        />
      )}
    </article>
  );
}
