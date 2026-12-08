import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { NAV_ITEMS, PAGE_ROUTES, type PageId } from '../types/navigation';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onBookTrial: () => void;
}

const PRIMARY_LINKS = NAV_ITEMS.filter((item) => item.primary);
const MORE_LINKS = NAV_ITEMS.filter((item) => !item.primary);

export function Navbar({ currentPage, onNavigate, onBookTrial }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    event.preventDefault();
    event.currentTarget.closest('details')?.removeAttribute('open');
    setMobileMenuOpen(false);
    onNavigate(page);
  };

  return (
    <header className="sticky top-0 z-40 bg-[rgba(241,243,246,0.97)] backdrop-blur-[10px] border-b border-[#dce3ec]">
              <div className="w-full h-[72px] px-3 sm:px-6 lg:px-8 flex items-center gap-2 sm:gap-4">
        {/* Brand */}
        <a
          href={PAGE_ROUTES.home}
          onClick={(event) => handleLinkClick(event, 'home')}
          className="flex items-center gap-3 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e84e1b]"
        >
          <img
            src="/p1-mark.svg"
            alt=""
            width={40}
            height={40}
            className="w-10 h-10 rounded-md shrink-0"
          />
          <span className="font-display text-[1rem] sm:text-[1.3rem] leading-[1.15] tracking-[0.04em] text-[#1e3a8a] truncate min-w-0 max-w-[9rem]">
            P1 FITNESS
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden xl:flex flex-1 items-center justify-center gap-5 text-[0.85rem] font-medium text-[#475569] whitespace-nowrap"
        >
          {PRIMARY_LINKS.map((link) => {
            const isActive = currentPage === link.page;
            return (
              <a
                key={link.page}
                href={PAGE_ROUTES[link.page]}
                aria-current={isActive ? 'page' : undefined}
                onClick={(event) => handleLinkClick(event, link.page)}
                className={`border-b-2 pb-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e84e1b] ${
                  isActive
                    ? 'border-[#e84e1b] text-[#e84e1b]'
                    : 'border-transparent hover:text-[#0f172a]'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Secondary pages: native disclosure keeps this keyboard-accessible without JS */}
          <details className="relative">
            <summary className="list-none cursor-pointer select-none flex items-center gap-1 border-b-2 border-transparent pb-1 hover:text-[#0f172a] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#e84e1b] [&::-webkit-details-marker]:hidden">
              More
              <ChevronDown className="w-3.5 h-3.5" aria-hidden="true" />
            </summary>

            <div className="absolute right-0 top-full mt-3 w-72 p-1.5 bg-white border border-[#dce3ec] rounded-md shadow-lg space-y-0.5">
              {MORE_LINKS.map((link) => {
                const isActive = currentPage === link.page;
                return (
                  <a
                    key={link.page}
                    href={PAGE_ROUTES[link.page]}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(event) => handleLinkClick(event, link.page)}
                    className={`block px-3 py-2 rounded text-[0.85rem] transition-colors duration-150 ${
                      isActive
                        ? 'bg-[#eef2f6] text-[#e84e1b]'
                        : 'text-[#475569] hover:bg-[#eef2f6] hover:text-[#0f172a]'
                    }`}
                  >
                    {link.longLabel}
                  </a>
                );
              })}
            </div>
          </details>
        </nav>

        <div className="ml-auto flex items-center justify-end gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookTrial();
            }}
            className="cta-pulse px-2.5 sm:px-4 py-2.5 min-h-[40px] text-[0.8rem] sm:text-[0.9rem] font-medium text-white bg-[#e84e1b] hover:bg-[#cf3f10] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
          >
            <span className="sm:hidden">Free Trial</span>
            <span className="hidden sm:inline">Book Free Trial</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-md border border-[#dce3ec] bg-white text-[#0f172a] hover:border-[#e84e1b] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#e84e1b] shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Collapsible mobile menu */}
      {mobileMenuOpen && (
        <nav
          id="mobile-nav-drawer"
          aria-label="Mobile navigation"
          className="xl:hidden border-t border-[#dce3ec] bg-[#eef2f6] px-4 py-4"
        >
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((link) => {
              const isActive = currentPage === link.page;
              return (
                <a
                  key={link.page}
                  href={PAGE_ROUTES[link.page]}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(event) => handleLinkClick(event, link.page)}
                  className={`px-3 py-3 text-base font-medium rounded-md transition-colors duration-150 ${
                    isActive
                      ? 'bg-white text-[#e84e1b]'
                      : 'text-[#0f172a] hover:text-[#e84e1b] hover:bg-white'
                  }`}
                >
                  {link.longLabel}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
