import { useEffect, RefObject } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Masked Baseline Line-Rise & Blur-Reveal with Downward-Only Scroll Replay:
 * - Elements with `.line-rise` sit inside an `overflow-hidden` mask and glide upward (`yPercent: 105 -> 0`).
 * - Elements with `.blur-reveal` fade/un-blur cleanly (`opacity: 0, y: 24, filter: blur(8px) -> clear`).
 * - Plays onEnter, stays visible onEnterBack, resets silently ONLY onLeaveBack.
 */
export function useBlurReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      const lineItems = gsap.utils.toArray<HTMLElement>('.line-rise');
      lineItems.forEach((el, idx) => {
        gsap.set(el, { yPercent: 105, opacity: 0 });
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          onEnter: () => {
            gsap.to(el, {
              yPercent: 0,
              opacity: 1,
              duration: 0.95,
              delay: (idx % 3) * 0.08,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          },
          onEnterBack: () => {
            gsap.set(el, { yPercent: 0, opacity: 1 });
          },
          onLeaveBack: () => {
            gsap.set(el, { yPercent: 105, opacity: 0 });
          },
        });
      });

      const blurItems = gsap.utils.toArray<HTMLElement>('.blur-reveal');
      blurItems.forEach((el, idx) => {
        gsap.set(el, { opacity: 0, y: 24, filter: 'blur(8px)' });
        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          onEnter: () => {
            gsap.to(el, {
              opacity: 1,
              y: 0,
              filter: 'blur(0px)',
              duration: 0.8,
              delay: (idx % 3) * 0.06,
              ease: 'power3.out',
              overwrite: 'auto',
            });
          },
          onEnterBack: () => {
            gsap.set(el, { opacity: 1, y: 0, filter: 'blur(0px)' });
          },
          onLeaveBack: () => {
            gsap.set(el, { opacity: 0, y: 24, filter: 'blur(8px)' });
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [containerRef]);
}
