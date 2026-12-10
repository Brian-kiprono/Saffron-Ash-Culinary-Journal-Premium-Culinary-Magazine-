import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';
import { NewsletterForm } from '@/src/components/forms/NewsletterForm';

export function NewsletterPage() {
  usePageSeo({
    title: 'Sunday Dispatch Newsletter',
    description:
      'Subscribe to Saffron & Ash weekly dispatches: seasonal recipes, Kenyan & East African pantry guides, and weekend baking notes.',
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Newsletter' }]} />

      <div className="mb-10 border-b border-[#e2ded4] pb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#14532d]">
          Reader Editions
        </p>
        <h1 className="mt-1 font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
          The Sunday Dispatch
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#5c5850]">
          Choose the editorial cadence that fits your kitchen. Subscribers receive seasonal menus,
          tested East African and global dishes, and pantry essays with zero third-party ad
          trackers.
        </p>
      </div>

      <NewsletterForm />
    </div>
  );
}
