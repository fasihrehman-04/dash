import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Downward-Only Scroll Replay + Blur-to-Reveal:
 * Plays onEnter (scrolling down into view), stays cleanly visible onEnterBack,
 * and silently resets ONLY onLeaveBack (exiting completely below the viewport).
 */
export function useBlurReveal(
  containerRef: RefObject<HTMLElement | null>,
  selector = '.blur-reveal'
) {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const elements = gsap.utils.toArray<HTMLElement>(selector);
      elements.forEach((el) => {
        gsap.set(el, { opacity: 0, y: 28, filter: 'blur(10px)' });

        ScrollTrigger.create({
          trigger: el,
          start: 'top 88%',
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.75,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          },
          onEnterBack: () => {
            gsap.set(el, { opacity: 1, y: 0, filter: 'blur(0px)' });
          },
          onLeaveBack: () => {
            gsap.set(el, { opacity: 0, y: 28, filter: 'blur(10px)' });
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef, selector]);
}
