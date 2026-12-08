import { useState } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { ACADEMY_BRAND, NAV_ITEMS } from '../utils/academyData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (href: string) => void;
}

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="fixed top-3 inset-x-0 z-40 px-4 sm:px-6 lg:px-10 pointer-events-none">
      <div className="mx-auto max-w-[1280px] pointer-events-auto">
        <div className="relative overflow-hidden rounded-2xl bg-[#FFFFFF]/95 border border-[#15131C]/10 shadow-[0_12px_36px_rgba(21,19,28,0.08)]">
          <div className="flex items-center justify-between gap-6 px-4 sm:px-7 h-14 sm:h-16">
            {/* Zone 1: Official NextGen Crest Medallion + Single-Line Wordmark */}
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('#top');
              }}
              className="inline-flex items-center gap-3 text-[#15131C] font-display text-xl sm:text-2xl font-extrabold tracking-[0.04em] uppercase whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B2FA6]"
            >
              <span className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden ring-2 ring-[#E5B240] bg-[#15131C] shrink-0 shadow-sm">
                <img
                  src={ACADEMY_BRAND.logoSrc}
                  alt=""
                  aria-hidden="true"
                  className="w-full h-full object-contain scale-[1.15]"
                />
              </span>
              <span className="inline-flex items-baseline">
                <span>NEXT</span>
                <span className="text-[#9A6B0A]">GEN</span>
              </span>
            </a>

            {/* Zone 2: Concise single-line text links */}
            <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6 lg:gap-8">
              {NAV_ITEMS.map((item) => {
                const isActive = item.href === '/contact' && currentPath === '/contact';
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    className={`relative text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 py-1 after:absolute after:left-0 after:bottom-0 after:h-[2px] after:bg-[#5B2FA6] after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#5B2FA6] ${
                      isActive
                        ? 'text-[#5B2FA6] after:w-full'
                        : 'text-[#15131C]/78 hover:text-[#5B2FA6] after:w-0 hover:after:w-full'
                    }`}
                  >
                    {item.label}
                  </a>
                );
              })}
            </nav>

            {/* Zone 3: Primary Championship Gold Reservation & Info Form Link + mobile toggle */}
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={ACADEMY_BRAND.registrationFormUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 sm:px-5 py-2 rounded-lg bg-[#E5B240] hover:bg-[#D49E2A] text-[#15131C] text-sm font-bold tracking-tight transition-colors duration-150 whitespace-nowrap shrink-0 shadow-[0_6px_16px_rgba(229,178,64,0.28)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#5B2FA6]"
              >
                Reserve Spot
              </a>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-expanded={mobileOpen}
                aria-controls="mobile-nav-drawer"
                aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
                className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-[#15131C] hover:bg-[#5B2FA6]/8 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#5B2FA6]"
              >
                {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Scroll Progress Hairline */}
          <motion.div
            aria-hidden="true"
            style={{ scaleX: smoothProgress, transformOrigin: 'left center' }}
            className="h-[2.5px] w-full bg-gradient-to-r from-[#5B2FA6] via-[#7A45D1] to-[#E5B240]"
          />
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileOpen && (
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="mt-2 p-4 rounded-2xl bg-[#FFFFFF]/96 border border-[#15131C]/10 shadow-[0_20px_50px_rgba(21,19,28,0.14)] md:hidden flex flex-col gap-1"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(item.href);
                }}
                className={`px-3 py-3 text-base font-semibold border-b border-[#15131C]/8 last:border-b-0 transition-colors ${
                  item.href === '/contact' && currentPath === '/contact'
                    ? 'text-[#5B2FA6]'
                    : 'text-[#15131C]/90 hover:text-[#5B2FA6]'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
