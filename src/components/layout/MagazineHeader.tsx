import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { BRAND_CONFIG, PRIMARY_NAV_LINKS } from '@/src/lib/config/site';
import { useReader } from '@/src/context/ReaderContext';

export function MagazineHeader() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { savedRecipes, shoppingList } = useReader();
  const totalSaved = savedRecipes.length + shoppingList.filter((i) => !i.checked).length;

  return (
    <header className="sticky top-0 z-40 border-b border-[#eae6dd] bg-white/95 backdrop-blur-sm no-print">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <Link
          to="/"
          className="font-editorial text-2xl font-semibold tracking-tight text-[#161614] whitespace-nowrap shrink-0"
        >
          {BRAND_CONFIG.name}
        </Link>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary publication navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5c5850]"
        >
          {PRIMARY_NAV_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `whitespace-nowrap shrink-0 py-1 transition-colors border-b ${
                  isActive
                    ? 'border-[#14532d] text-[#161614]'
                    : 'border-transparent hover:border-[#161614]/30 hover:text-[#161614]'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Single primary action on desktop + mobile toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <Link
            to="/saved"
            className="hidden md:inline-flex items-center gap-2 border border-[#dcd7cb] bg-[#fcfbf8] px-4 py-2 text-xs font-medium tracking-wide text-[#1f1e1c] transition-colors hover:border-[#156237] hover:bg-[#156237] hover:text-white whitespace-nowrap shrink-0"
          >
            <span>Recipe Box</span>
            {totalSaved > 0 && (
              <span className="font-mono tabular-nums opacity-75">({totalSaved})</span>
            )}
          </Link>

          <button
            type="button"
            aria-expanded={mobileOpen}
            aria-controls="mobile-publication-menu"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center border border-[#e2ded4] text-[#161614] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-publication-menu"
          className="border-t border-[#e2ded4] bg-[#faf9f6] px-4 py-5 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {PRIMARY_NAV_LINKS.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                onClick={() => setMobileOpen(false)}
                className="border-b border-[#ece8df] pb-2.5 text-base font-medium text-[#161614]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2.5">
              <Link
                to="/search"
                onClick={() => setMobileOpen(false)}
                className="border border-[#e2ded4] bg-white px-3 py-2.5 text-center text-sm font-medium text-[#161614]"
              >
                Search Archive
              </Link>
              <Link
                to="/saved"
                onClick={() => setMobileOpen(false)}
                className="border border-[#156237] bg-[#156237] px-3 py-2.5 text-center text-sm font-medium text-white"
              >
                Recipe Box ({totalSaved})
              </Link>
              <Link
                to="/shopping-list"
                onClick={() => setMobileOpen(false)}
                className="border border-[#e2ded4] bg-white px-3 py-2.5 text-center text-sm font-medium text-[#161614]"
              >
                Shopping List
              </Link>
              <Link
                to="/newsletter"
                onClick={() => setMobileOpen(false)}
                className="border border-[#e2ded4] bg-white px-3 py-2.5 text-center text-sm font-medium text-[#161614]"
              >
                Newsletter
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
