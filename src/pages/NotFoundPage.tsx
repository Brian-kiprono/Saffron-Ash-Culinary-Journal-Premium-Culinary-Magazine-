import { Link } from 'react-router-dom';
import { usePageSeo } from '@/src/lib/seo/metadata';

export function NotFoundPage() {
  usePageSeo({
    title: 'Page Not Found (404)',
    description: 'The requested page or recipe could not be found in the Saffron & Ash archive.',
  });

  return (
    <div className="mx-auto max-w-3xl px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#14532d]">Error 404</p>
      <h1 className="mt-3 font-editorial text-5xl font-semibold text-[#161614]">
        This Page Is Not in Our Issue
      </h1>
      <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#5c5850]">
        The recipe, story, or pantry guide you are looking for may have moved or is not published.
        Explore our recipe archive or return to the front page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="border border-[#161614] bg-[#161614] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-white hover:bg-[#14532d] hover:border-[#14532d]"
        >
          Return Home
        </Link>
        <Link
          to="/recipes"
          className="border border-[#d6d0c4] bg-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#161614] hover:border-[#161614]"
        >
          Search All Recipes
        </Link>
      </div>
    </div>
  );
}
