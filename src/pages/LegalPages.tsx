import { useState } from 'react';
import { BRAND_CONFIG } from '@/src/lib/config/site';
import { usePageSeo } from '@/src/lib/seo/metadata';
import { Breadcrumbs } from '@/src/components/shared/Breadcrumbs';

const COOKIE_PREF_KEY = 'saffron_ash_cookie_preferences_v1';

export function PrivacyPage() {
  const [essentialOnly, setEssentialOnly] = useState(() => {
    if (typeof window === 'undefined') return true;
    return window.localStorage.getItem(COOKIE_PREF_KEY) !== 'analytics-enabled';
  });
  const [savedBanner, setSavedBanner] = useState(false);

  usePageSeo({
    title: 'Privacy Policy & Cookie Preferences',
    description:
      'How Saffron & Ash handles local browser storage, newsletter email consent, and minimal privacy-first preferences.',
  });

  function handleSavePreferences(analytics: boolean) {
    setEssentialOnly(!analytics);
    window.localStorage.setItem(
      COOKIE_PREF_KEY,
      analytics ? 'analytics-enabled' : 'essential-only',
    );
    setSavedBanner(true);
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Privacy Policy' }]} />

      <h1 className="font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
        Privacy Policy &amp; Local Storage Notice
      </h1>
      <p className="mt-3 text-xs text-[#6d675d]">
        Effective {BRAND_CONFIG.copyrightYear} · {BRAND_CONFIG.name}
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#2c2a26]">
        <section>
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            1. Local-First Browser Storage
          </h2>
          <p className="mt-2">
            When running in Guest Mode, your Recipe Box bookmarks, shopping list items, measurement
            unit preference (Metric/Imperial), and active cooking step progress are stored strictly
            in your browser’s <code className="font-mono">localStorage</code>. They are not sent to
            external advertising brokers.
          </p>
        </section>

        <section>
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            2. Newsletter &amp; Contact Submissions
          </h2>
          <p className="mt-2">
            Email addresses submitted through the newsletter or contact form are validated on the
            server and used solely to respond to inquiries or deliver requested editorial editions
            when a mail provider (such as Resend) is configured.
          </p>
        </section>

        <section className="border border-[#dcd7cb] bg-white p-6">
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            3. Cookie &amp; Storage Preferences
          </h2>
          <p className="mt-2 text-[#5c5850]">
            Current setting:{' '}
            <span className="font-semibold text-[#161614]">
              {essentialOnly ? 'Essential Local Storage Only' : 'Essential + Optional Readership Metrics'}
            </span>
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => handleSavePreferences(false)}
              className="border border-[#161614] bg-[#161614] px-4 py-2 text-xs font-medium text-white"
            >
              Use Essential Only
            </button>
            <button
              type="button"
              onClick={() => handleSavePreferences(true)}
              className="border border-[#d6d0c4] bg-white px-4 py-2 text-xs font-medium text-[#161614] hover:border-[#161614]"
            >
              Allow Optional Readership Preferences
            </button>
          </div>
          {savedBanner && (
            <p role="status" className="mt-3 text-xs text-[#14532d]">
              Preference saved locally in your browser.
            </p>
          )}
        </section>
      </div>
    </div>
  );
}

export function TermsPage() {
  usePageSeo({
    title: 'Terms, Conditions & Content Attribution',
    description:
      'Terms of use, recipe attribution, allergen disclaimers, and open-source licensing for Saffron & Ash.',
  });

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <Breadcrumbs items={[{ label: 'Terms & Conditions' }]} />

      <h1 className="font-editorial text-4xl font-semibold text-[#161614] sm:text-5xl">
        Terms, Conditions &amp; Attribution
      </h1>
      <p className="mt-3 text-xs text-[#6d675d]">
        Updated {BRAND_CONFIG.copyrightYear} · {BRAND_CONFIG.name}
      </p>

      <div className="mt-8 space-y-6 text-sm leading-relaxed text-[#2c2a26]">
        <section>
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            1. Original Editorial Content &amp; Illustrative Library
          </h2>
          <p className="mt-2">
            All recipes, essays, technique guides, and contributor profiles included in this starter
            publication are original illustrative editorial content created for {BRAND_CONFIG.name}
            . Contributor personas are fictional editorial profiles unless explicitly replaced by
            verified staff biographies in your own deployment.
          </p>
        </section>

        <section>
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            2. Allergen &amp; Kitchen Safety Responsibility
          </h2>
          <p className="mt-2">
            Ingredient allergen disclosures are provided for guidance based on standard ingredient
            formulations. Always verify packaged spice blends, stocks, fermented pastes, and sauces
            for trace allergens or cross-contamination before serving guests with allergies.
          </p>
        </section>

        <section>
          <h2 className="font-editorial text-2xl font-semibold text-[#161614]">
            3. Source Code License
          </h2>
          <p className="mt-2">
            Application source code is provided under the terms described in the repository{' '}
            <code className="font-mono">LICENSE</code> file.
          </p>
        </section>
      </div>
    </div>
  );
}
