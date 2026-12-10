import { Link } from 'react-router-dom';
import { BRAND_CONFIG, FOOTER_COLUMNS, SOCIAL_LINKS } from '@/src/lib/config/site';

export function MagazineFooter() {
  return (
    <footer className="border-t border-[#eae6dd] bg-[#fcfbf8] text-[#1f1e1c] no-print">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-[#eae6dd] pb-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Link to="/" className="font-editorial text-3xl font-semibold tracking-tight">
              {BRAND_CONFIG.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#5c5850]">
              {BRAND_CONFIG.tagline}. Published from {BRAND_CONFIG.editorialCity} with a focus on
              East African kitchens and international craft.
            </p>
            <p className="mt-4 text-xs text-[#6d675d]">
              {BRAND_CONFIG.edition} · {BRAND_CONFIG.illustrativeNotice}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-4 lg:col-span-8">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5c5850]">
                Publication
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COLUMNS.publication.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-[#161614] hover:text-[#14532d] hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5c5850]">
                Kitchen
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COLUMNS.kitchen.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-[#161614] hover:text-[#14532d] hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5c5850]">
                Reader Tools
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COLUMNS.readerTools.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-[#161614] hover:text-[#14532d] hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#5c5850]">
                Magazine
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm">
                {FOOTER_COLUMNS.magazine.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-[#161614] hover:text-[#14532d] hover:underline">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-4 text-xs text-[#5c5850] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {BRAND_CONFIG.copyrightYear} {BRAND_CONFIG.name}. Original editorial copy and recipes.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#161614] hover:underline"
              >
                {social.label} ({social.handle})
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
