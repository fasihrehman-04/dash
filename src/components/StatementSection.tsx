import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_TEXT =
  'At DASH, every dish tells a story of fire, patience, and bold Chinese tradition—reimagined by two lifelong friends for a table that celebrates flavor, warmth, and unforgettable nights.';

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const words = STATEMENT_TEXT.split(' ');

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      const wordEls = gsap.utils.toArray<HTMLElement>('.statement-word');
      if (!wordEls.length) return;

      gsap.set(wordEls, {
        color: 'rgba(245, 242, 235, 0.16)',
        textShadow: '0 0 0px rgba(239, 68, 68, 0)',
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          end: 'bottom 32%',
          scrub: 1.15,
        },
      });

      wordEls.forEach((word, i) => {
        const at = i * 0.08;
        // Phase 1: Word ignites in luminous crimson lantern red at active edge
        tl.to(
          word,
          {
            color: '#EF4444',
            textShadow: '0 0 24px rgba(239, 68, 68, 0.55)',
            duration: 0.25,
            ease: 'power1.inOut',
          },
          at
        );
        // Phase 2: Settles cleanly into warm ivory white
        tl.to(
          word,
          {
            color: '#F5F2EB',
            textShadow: '0 0 0px rgba(239, 68, 68, 0)',
            duration: 0.35,
            ease: 'power1.out',
          },
          at + 0.18
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Culinary Philosophy"
      className="relative bg-[#09090B] border-y border-[#D4AF37]/10 overflow-hidden"
    >
      {/* Subtle crimson center radial halo */}
      <div
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          background:
            'radial-gradient(ellipse 60% 45% at 50% 50%, rgba(153, 27, 27, 0.18), transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto py-28 sm:py-36 px-6">
        <p className="font-serif text-3xl sm:text-4xl md:text-[46px] lg:text-[52px] font-semibold leading-[1.26] tracking-tight text-center text-balance">
          {words.map((word, index) => (
            <span
              key={index}
              className="statement-word inline-block mr-[0.26em] text-[#F5F2EB] transition-none"
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
