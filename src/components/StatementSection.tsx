import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STATEMENT_TEXT =
  'At DASH, every dish tells a story of fire, patience, and bold Chinese tradition—reimagined by two lifelong friends for a table that celebrates flavor, warmth, and unforgettable nights.';

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const words = STATEMENT_TEXT.split(' ');

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion) return;

    const els = wordRefs.current.filter(Boolean) as HTMLSpanElement[];
    if (!els.length || !sectionRef.current) return;

    const total = els.length;
    const UNREAD = 'rgba(245, 242, 235, 0.18)';
    const CREST = '#EF4444';
    const DONE = '#F5F2EB';

    // Initialize static spans once with no layout-shifting properties
    els.forEach((el) => {
      el.style.color = UNREAD;
      el.style.textShadow = '0 0 0px rgba(239, 68, 68, 0)';
    });

    const st = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 78%',
      end: 'bottom 35%',
      scrub: 0.8,
      onUpdate: (self) => {
        const progress = self.progress;
        const head = progress * (total + 3);

        for (let i = 0; i < total; i++) {
          const el = els[i];
          const delta = head - i;

          if (delta <= 0) {
            el.style.color = UNREAD;
            el.style.textShadow = '0 0 0px rgba(239, 68, 68, 0)';
          } else if (delta > 0 && delta < 2.2) {
            // Active magical crimson crest
            const intensity = Math.sin((delta / 2.2) * Math.PI);
            el.style.color = CREST;
            el.style.textShadow = `0 0 ${(18 * intensity).toFixed(1)}px rgba(239, 68, 68, ${(0.45 * intensity).toFixed(2)})`;
          } else {
            el.style.color = DONE;
            el.style.textShadow = '0 0 0px rgba(239, 68, 68, 0)';
          }
        }
      },
    });

    return () => {
      st.kill();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Culinary Philosophy"
      className="relative bg-[#09090B] border-y border-[#D4AF37]/10 overflow-hidden"
    >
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
              ref={(el) => {
                wordRefs.current[index] = el;
              }}
              className="inline-block mr-[0.26em] text-[#F5F2EB] will-change-[color] transition-colors duration-150"
            >
              {word}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}
