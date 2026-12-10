import { Link } from 'react-router-dom';
import { Bookmark } from 'lucide-react';
import { EditorialMedia } from '@/src/components/shared/EditorialMedia';
import { formatMinutes } from '@/src/lib/utils/measurements';
import { useReader } from '@/src/context/ReaderContext';
import type { Recipe } from '@/src/types/editorial';

interface RecipeCardProps {
  recipe: Recipe;
  priority?: boolean;
}

export function RecipeCard({ recipe, priority = false }: RecipeCardProps) {
  const { isRecipeSaved, toggleSaveRecipe } = useReader();
  const saved = isRecipeSaved(recipe.id);

  return (
    <article className="group flex flex-col border-b border-[#e2ded4] pb-6">
      <div className="relative">
        <Link to={`/recipes/${recipe.slug}`} className="block">
          <EditorialMedia
            media={recipe.image}
            title={recipe.title}
            subtitle={recipe.cuisineName}
            aspectClass="aspect-[4/3]"
            priority={priority}
          />
        </Link>
        <button
          type="button"
          aria-label={saved ? `Remove ${recipe.title} from Recipe Box` : `Save ${recipe.title} to Recipe Box`}
          aria-pressed={saved}
          onClick={() => toggleSaveRecipe(recipe.id, recipe.slug)}
          className={`absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center border transition-colors ${
            saved
              ? 'border-[#14532d] bg-[#14532d] text-white'
              : 'border-[#e2ded4] bg-[#faf9f6]/95 text-[#161614] hover:border-[#161614]'
          }`}
        >
          <Bookmark className="h-4 w-4" fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      {/* Unboxed editorial metadata with typographic separators (no pills) */}
      <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-[#5c5850]">
        <Link
          to={`/cuisines/${recipe.cuisineSlug}`}
          className="font-medium text-[#14532d] hover:underline"
        >
          {recipe.cuisineName}
        </Link>
        <span aria-hidden="true">·</span>
        <span className="tabular-nums">{formatMinutes(recipe.totalTimeMinutes)}</span>
        <span aria-hidden="true">·</span>
        <span>{recipe.difficulty}</span>
      </div>

      <h3 className="mt-1.5 font-editorial text-2xl font-semibold leading-snug text-[#161614]">
        <Link to={`/recipes/${recipe.slug}`} className="hover:text-[#14532d] transition-colors">
          {recipe.title}
        </Link>
      </h3>

      <p className="mt-2 text-sm leading-relaxed text-[#5c5850] line-clamp-2">
        {recipe.description}
      </p>

      {recipe.dietaryTags.length > 0 && (
        <p className="mt-3 text-xs tracking-wide text-[#6d675d]">
          {recipe.dietaryTags.join(' · ')}
        </p>
      )}
    </article>
  );
}
