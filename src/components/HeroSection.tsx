import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowUpRight } from 'lucide-react';
import { CherryBlossomBranch, HangingSilkLantern } from './AtmosphereMotifs';
import { useSmoothScroll } from './SmoothScrollProvider';

interface HeroSectionProps {
  onOpenCart: () => void;
}

export function HeroSection({ onOpenCart }: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollToSection } = useSmoothScroll();

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-line-rise',
        { yPercent: 105, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.08,
          ease: 'power3.out',
          delay: 0.15,
        }
      );

      gsap.fromTo(
        '.hero-fade',
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.28,
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-end pb-16 sm:pb-24 pt-28 overflow-hidden bg-[#09090B]"
    >
      {/* Full-Bleed Dark Chinese Culinary Photography */}
      <div className="absolute inset-0 z-0">
        <img
          src="/src/assets/images/hero_dash_dining_1797413571026.jpg"
          alt="DASH luxury Chinese dining spread with steaming bamboo dim sum and wok dishes"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center scale-[1.03]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-[#09090B]/60 to-[#09090B]/45" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 22% 72%, rgba(9,9,11,0.82) 0%, rgba(9,9,11,0.35) 55%, transparent 100%)',
          }}
        />
      </div>

      {/* Subtle Warm Red Lantern Glow & Cherry Blossom Framing */}
      <div
        className="pointer-events-none absolute top-28 right-8 sm:right-20 z-10 hidden sm:block opacity-75"
        aria-hidden="true"
      >
        <HangingSilkLantern size="md" />
      </div>
      <CherryBlossomBranch className="absolute top-20 left-0 w-64 sm:w-80 z-10 opacity-40" />

      {/* Main Hero Copy */}
      <div className="relative z-20 max-w-7xl mx-auto w-full px-6 sm:px-10">
        <div className="max-w-3xl space-y-6">
          <div className="overflow-hidden">
            <p className="hero-line-rise font-mono text-xs sm:text-sm tracking-[0.22em] uppercase text-[#E5B84B]">
              Modern Chinese Dining · Shahdara Town, Lahore
            </p>
          </div>

          <h1 className="font-serif text-[clamp(2.65rem,5.4vw,4.75rem)] font-semibold leading-[1.06] tracking-tight text-[#F5F2EB] text-balance">
            <span className="block overflow-hidden">
              <span className="hero-line-rise block">Crafted in Fire.</span>
            </span>
            <span className="block overflow-hidden">
              <span className="hero-line-rise block italic bg-gradient-to-r from-[#F6D365] via-[#E5B84B] to-[#D4AF37] bg-clip-text text-transparent">
                Served in Gold.
              </span>
            </span>
          </h1>

          <div className="overflow-hidden">
            <p className="hero-line-rise text-base sm:text-lg text-[#F5F2EB]/82 max-w-xl leading-relaxed">
              An intimate nocturnal sanctuary of 900°F wok mastery, hand-pleated
              truffle dim sum, and warm crimson-lantern hospitality founded by
              Dawood Hamid and Shoaib.
            </p>
          </div>

          <div className="hero-fade flex flex-wrap items-center gap-4 pt-2">
            <button
              type="button"
              onClick={() => scrollToSection('#menu')}
              className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#F6D365] via-[#E5B84B] to-[#D4AF37] text-[#09090B] font-semibold text-sm tracking-wide hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_8px_30px_rgba(212,175,55,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]"
            >
              <span>Explore the Menu</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#16161A]/80 backdrop-blur-md border border-[#D4AF37]/35 hover:border-[#D4AF37] text-[#F5F2EB] font-medium text-sm tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
            >
              <span>View Order Bag</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
