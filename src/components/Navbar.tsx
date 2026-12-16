import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ShoppingBag, ArrowUpRight } from 'lucide-react';
import { DashLogo } from './BrandLogo';
import { CherryBlossomBranch } from './AtmosphereMotifs';
import { RESTAURANT_INFO } from '../data/menuData';
import { useSmoothScroll } from './SmoothScrollProvider';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  logoVisible: boolean;
}

const OVERLAY_LINKS = [
  { num: '01.', label: 'The Menu', target: '#menu' },
  { num: '02.', label: "Founders' Story", target: '#founders' },
  { num: '03.', label: 'Signature Dishes', target: '#menu' },
  { num: '04.', label: 'Ambiance', target: '#ambiance' },
  { num: '05.', label: 'Order on WhatsApp', target: 'cart' },
];

export function Navbar({ cartCount, onOpenCart, logoVisible }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = (target: string) => {
    setMenuOpen(false);
    if (target === 'cart') {
      onOpenCart();
      return;
    }
    scrollToSection(target);
  };

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled
            ? 'bg-[#09090B]/88 backdrop-blur-xl border-b border-[#D4AF37]/15'
            : 'bg-gradient-to-b from-[#09090B]/80 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-10 h-16 sm:h-20 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark / Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('#hero');
            }}
            initial={{ opacity: 0, y: -10 }}
            animate={{
              opacity: logoVisible ? 1 : 0,
              y: logoVisible ? 0 : -10,
            }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="shrink-0 flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] rounded-md"
            aria-label="DASH Home"
          >
            <DashLogo size="sm" gradientId="header-dash-gold" />
          </motion.a>

          {/* Zone 2: Clean Desktop Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-sm font-medium text-[#F5F2EB]/80"
          >
            <button
              type="button"
              onClick={() => scrollToSection('#menu')}
              className="hover:text-[#E5B84B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Menu
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#founders')}
              className="hover:text-[#E5B84B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Founders
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#ambiance')}
              className="hover:text-[#E5B84B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Ambiance
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('#reviews')}
              className="hover:text-[#E5B84B] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reviews
            </button>
          </nav>

          {/* Zone 3: Cart Action & Rolling MENU/CLOSE Toggle */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open order cart, ${cartCount} items`}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#16161A]/85 backdrop-blur-md border border-[#D4AF37]/30 hover:border-[#D4AF37] text-[#F5F2EB] text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <ShoppingBag className="w-4 h-4 text-[#E5B84B]" />
              <span>Order</span>
              <span
                data-testid="cart-badge"
                className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full bg-[#D4AF37] text-[#09090B] font-mono text-xs font-semibold tabular-nums"
              >
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#16161A]/85 backdrop-blur-md border border-[#D4AF37]/25 hover:border-[#D4AF37]/70 text-[#F5F2EB] text-xs font-medium tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span className="relative h-4 overflow-hidden inline-block">
                <span
                  className={`block transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    menuOpen ? '-translate-y-4' : 'translate-y-0'
                  }`}
                >
                  <span className="block h-4 leading-4">Menu</span>
                  <span className="block h-4 leading-4 text-[#E5B84B]">Close</span>
                </span>
              </span>

              {/* Animated 3-line to X icon */}
              <span className="relative w-4 h-3 flex flex-col justify-between">
                <span
                  className={`block h-[1.5px] w-full bg-[#E5B84B] transition-transform duration-300 origin-center ${
                    menuOpen ? 'translate-y-[5px] rotate-45' : ''
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-[#E5B84B] transition-opacity duration-200 ${
                    menuOpen ? 'opacity-0' : 'opacity-100'
                  }`}
                />
                <span
                  className={`block h-[1.5px] w-full bg-[#E5B84B] transition-transform duration-300 origin-center ${
                    menuOpen ? '-translate-y-[5.5px] -rotate-45' : ''
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Luxury Navigation Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 bg-[#09090B]/98 backdrop-blur-2xl flex flex-col justify-between pt-28 pb-10 px-6 sm:px-12 overflow-y-auto"
            role="dialog"
            aria-modal="true"
            aria-label="Full navigation menu"
          >
            {/* Subtle crimson lantern ambient glow */}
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
              <nav className="lg:col-span-8 flex flex-col gap-4 sm:gap-6">
                {OVERLAY_LINKS.map((item, idx) => (
                  <motion.button
                    key={item.label}
                    type="button"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.06 * idx,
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
                  <p className="text-[#F5F2EB]">{RESTAURANT_INFO.address}</p>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                    Hours
                  </p>
                  <p className="text-[#F5F2EB]">{RESTAURANT_INFO.hours}</p>
                </div>
                <div>
                  <p className="text-xs font-mono uppercase tracking-[0.2em] text-[#D4AF37] mb-1">
                    Direct Kitchen Line
                  </p>
                  <p className="font-mono tabular-nums text-[#F5F2EB]">
                    {RESTAURANT_INFO.phoneDisplay}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
