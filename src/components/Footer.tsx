import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { GYM_PROFILE, SOCIAL_LINKS } from '../data/gymData';
import { NAV_ITEMS, PAGE_ROUTES, type PageId } from '../types/navigation';

interface FooterProps {
  onNavigate: (page: PageId) => void;
}

/** Page links split into two balanced columns. */
const PAGE_COLUMNS = (() => {
  const half = Math.ceil(NAV_ITEMS.length / 2);
  return [NAV_ITEMS.slice(0, half), NAV_ITEMS.slice(half)];
})();

export function Footer({ onNavigate }: FooterProps) {
  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    page: PageId
  ) => {
    event.preventDefault();
    onNavigate(page);
  };

  return (
    <footer className="bg-[#132a52] border-t border-[#0b1c38] py-12">
      <div className="w-[min(1200px,92%)] mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          <div className="md:col-span-4 space-y-3">
            <a
              href={PAGE_ROUTES.home}
              onClick={(event) => handleNavClick(event, 'home')}
              className="inline-flex items-center gap-3"
            >
              <img
                src="/p1-mark.svg"
                alt=""
                width={40}
                height={40}
                className="w-10 h-10 rounded-md shrink-0"
              />
              <span className="flex flex-col leading-[1.15]">
                <span className="font-display text-[1.3rem] tracking-[0.04em] text-white">
                  P1 FITNESS
                </span>
              </span>
            </a>
            <p className="text-sm text-[#cbd5e1] leading-relaxed max-w-md">
              {GYM_PROFILE.address}
            </p>
            <p className="text-xs text-[#94a3b8] pt-1">
              Plus Code: <span className="font-mono text-white">{GYM_PROFILE.plusCode}</span>
            </p>

            {/* Social / connect icon links */}
            <div className="flex items-center gap-2.5 pt-2">
              {SOCIAL_LINKS.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.label}
                  title={link.label}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-white/25 bg-white/5 text-[#cbd5e1] hover:text-white hover:bg-[#e84e1b] hover:border-[#e84e1b] transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e84e1b]"
                >
                  {link.id === 'maps' && <MapPin className="w-4 h-4" aria-hidden="true" />}
                  {link.id === 'whatsapp' && (
                    <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  )}
                  {link.id === 'phone' && <Phone className="w-4 h-4" aria-hidden="true" />}
                </a>
              ))}
            </div>
          </div>

          <div className="md:col-span-5 space-y-2.5">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-[#94a3b8]">
              Pages
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-[#cbd5e1]">
              {PAGE_COLUMNS.map((column) => (
                <ul key={column[0].page} className="space-y-2">
                  {column.map((item) => (
                    <li key={item.page} className="break-words">
                      <a
                        href={PAGE_ROUTES[item.page]}
                        onClick={(event) => handleNavClick(event, item.page)}
                        className="inline-flex items-center gap-2 hover:text-[#f97316] transition-colors"
                      >
                        <span
                          className="w-[3px] h-4 bg-[#e84e1b] rounded-full shrink-0"
                          aria-hidden="true"
                        />
                        {item.longLabel}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>

          <div className="md:col-span-3 space-y-2.5">
            <p className="text-[0.78rem] font-semibold uppercase tracking-[0.1em] text-[#94a3b8]">
              Connect &amp; Hours
            </p>
            <div className="space-y-1.5 text-sm text-[#cbd5e1]">
              <p className="tabular-nums">
                Primary:{' '}
                <a
                  href={GYM_PROFILE.primaryPhoneHref}
                  className="font-mono font-semibold text-white hover:text-[#f97316]"
                >
                  {GYM_PROFILE.primaryPhoneDisplay}
                </a>
              </p>
              <p className="tabular-nums">
                Directory:{' '}
                <a
                  href={GYM_PROFILE.alternatePhoneHref}
                  className="font-mono text-[#e2e8f0] hover:text-[#f97316]"
                >
                  {GYM_PROFILE.alternatePhoneDisplay}
                </a>
              </p>
              <p className="text-xs text-[#94a3b8] pt-1 underline">
                Mon – Sat: {GYM_PROFILE.operatingHours.morning} ·{' '}
                {GYM_PROFILE.operatingHours.evening} · Sun Closed
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#94a3b8]">
          <p>
            © {new Date().getFullYear()} {GYM_PROFILE.fullTitle}. All rights reserved.
          </p>
          <p>
            Category: {GYM_PROFILE.category} · Instruction in Hindi &amp; English
          </p>
        </div>
      </div>
    </footer>
  );
}
