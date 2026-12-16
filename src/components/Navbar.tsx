import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { DashLogo } from './BrandLogo';
import { CherryBlossomBranch } from './AtmosphereMotifs';
import { RESTAURANT_INFO, WHATSAPP_NUMBER } from '../data/menuData';
import { useSmoothScroll } from './SmoothScrollProvider';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  logoVisible: boolean;
  logoRef: React.RefObject<HTMLAnchorElement | null>;
}

const OVERLAY_LINKS = [
  { num: '01 /', label: 'Home', target: '#hero' },
  { num: '02 /', label: 'Our Story', target: '#founders' },
  { num: '03 /', label: 'Menu', target: '#menu' },
  { num: '04 /', label: 'Ambiance', target: '#ambiance' },
  { num: '05 /', label: 'Contact & Hours', target: '#footer' },
];

export function Navbar({
  cartCount,
  onOpenCart,
  logoVisible,
  logoRef,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (target: string) => {
    setMenuOpen(false);
    scrollToSection(target);
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 h-20 sm:h-24 px-6 sm:px-10 flex items-center justify-between bg-transparent pointer-events-none">
        {/* Left: Golden DASH logo (targets exact preloader landing coordinates) */}
        <a
          ref={logoRef}
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('#hero');
          }}
          style={{ opacity: logoVisible ? 1 : 0 }}
          className="pointer-events-auto shrink-0 flex items-center transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md"
          aria-label="DASH Home"
        >
          <DashLogo size="sm" gradientId="header-dash-gold" />
        </a>

        {/* Right: Minimal borderless Cart Icon + tracked MENU / CLOSE toggle */}
        <div className="pointer-events-auto flex items-center gap-6 sm:gap-8">
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open order cart, ${cartCount} items`}
            className="relative inline-flex items-center justify-center p-1 text-[#F5F2EB] hover:text-[#D4AF37] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md"
          >
            <ShoppingBag className="w-5 h-5" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  data-testid="cart-badge"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  exit={{ scale: 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                  className="absolute -top-2 -right-2.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#D4AF37] text-[#09090B] font-mono text-[10px] font-bold flex items-center justify-center tabular-nums"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex items-center gap-3.5 text-xs tracking-[0.22em] font-medium uppercase text-[#F5F2EB] hover:text-[#D4AF37] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md py-1"
          >
            <span>{menuOpen ? 'CLOSE' : 'MENU'}</span>

            {/* 3 ultra-clean 1.5px horizontal lines animating to X */}
            <span className="relative w-6 h-3.5 flex flex-col justify-between">
              <span
                className={`block h-[1.5px] w-full bg-current transition-transform duration-300 origin-center ${
                  menuOpen ? 'translate-y-[6px] rotate-45' : ''
                }`}
              />
              <span
                className={`block h-[1.5px] w-full bg-current transition-opacity duration-200 ${
                  menuOpen ? 'opacity-0' : 'opacity-100'
                }`}
              />
              <span
                className={`block h-[1.5px] w-full bg-current transition-transform duration-300 origin-center ${
                  menuOpen ? '-translate-y-[6.5px] -rotate-45' : ''
                }`}
              />
            </span>
          </button>
        </div>
      </header>

      {/* Fullscreen Luxury Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#09090B]/98 backdrop-blur-2xl flex flex-col justify-between pt-28 pb-10 px-6 sm:px-12 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Full navigation menu"
          >
            {/* Subtle crimson lantern ambient glow & cherry blossom branch */}
            <div
              className="pointer-events-none absolute top-0 right-0 w-[34rem] h-[34rem] opacity-30"
              style={{
                background:
                  'radial-gradient(circle at 75% 25%, rgba(220,38,38,0.45), transparent 65%)',
              }}
            />
            <CherryBlossomBranch
              flip
              className="absolute top-12 right-0 w-72 sm:w-96 opacity-40"
            />

            <div className="relative z-10 max-w-6xl mx-auto w-full my-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
              <nav className="lg:col-span-8 flex flex-col gap-4 sm:gap-5">
                {OVERLAY_LINKS.map((item, idx) => (
                  <motion.button
                    key={item.label}
                    type="button"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.05 * idx,
                      duration: 0.45,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    onClick={() => handleLinkClick(item.target)}
                    className="group flex items-baseline gap-4 sm:gap-6 text-left cursor-pointer focus-visible:outline-none focus-visible:text-[#E5B84B]"
                  >
                    <span className="font-mono text-sm sm:text-base text-[#D4AF37] tabular-nums">
                      {item.num}
                    </span>
                    <span className="font-serif text-4xl sm:text-6xl font-semibold text-[#F5F2EB] group-hover:text-[#E5B84B] transition-colors">
                      {item.label}
                    </span>
                    <ArrowUpRight className="w-6 h-6 text-[#D4AF37] opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  </motion.button>
                ))}
              </nav>

              <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-[#D4AF37]/20 pt-6 lg:pt-0 lg:pl-8 space-y-5 text-sm text-[#A19E95]">
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                    Location
                  </p>
                  <p className="text-[#F5F2EB] leading-relaxed">
                    {RESTAURANT_INFO.address}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                    Opening Hours
                  </p>
                  <p className="text-[#F5F2EB]">{RESTAURANT_INFO.hours}</p>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-2">
                    Quick Order
                  </p>
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      'Assalam-o-Alaikum DASH! I would like to place an order or reserve a table.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-[#E5B84B] hover:text-[#F6D365] font-medium transition-colors"
                  >
                    <span>WhatsApp ({RESTAURANT_INFO.phoneDisplay})</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
