import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { DashRoofEmblem, DashWordmark } from '../BrandLogo';

interface PreloaderProps {
  onComplete: () => void;
}

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

function OdometerDigitReel({
  digit,
  exitDown,
}: {
  digit: number;
  exitDown: boolean;
}) {
  return (
    <span className="inline-block h-[1em] overflow-hidden align-top">
      <span
        className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]"
        style={{
          transform: exitDown
            ? 'translateY(105%)'
            : `translateY(-${digit * 10}%)`,
          opacity: exitDown ? 0 : 1,
          transitionProperty: 'transform, opacity',
        }}
      >
        {DIGITS.map((d) => (
          <span key={d} className="block h-[1em] leading-none">
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export function Preloader({ onComplete }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const roofWrapRef = useRef<HTMLDivElement>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement>(null);
  const logoGroupRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
  const [exitCounter, setExitCounter] = useState(false);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (params.get('autostart') === '1' || reducedMotion) {
      setIsDone(true);
      onComplete();
      return;
    }

    const ctx = gsap.context(() => {
      const counterProxy = { value: 0 };
      let wordmarkShown = false;

      // Initial hidden states
      gsap.set(roofWrapRef.current, {
        opacity: 0,
        scale: 0.9,
        y: 12,
        filter: 'blur(8px)',
      });
      gsap.set(wordmarkWrapRef.current, {
        opacity: 0,
        y: 14,
        filter: 'blur(10px)',
      });

      const tl = gsap.timeline();

      // 0% -> 45%: Pagoda roof fades & scales into center alone
      tl.to(
        roofWrapRef.current,
        {
          opacity: 1,
          scale: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.9,
          ease: 'power3.out',
        },
        0.1
      );

      // Drive odometer progress from 0 to 100
      tl.to(
        counterProxy,
        {
          value: 100,
          duration: 2.35,
          ease: 'power2.inOut',
          onUpdate: () => {
            const rounded = Math.round(counterProxy.value);
            setProgress(rounded);

            // At ~50%: roof lifts smoothly upward & DASH wordmark fades in underneath
            if (rounded >= 50 && !wordmarkShown) {
              wordmarkShown = true;
              gsap.to(roofWrapRef.current, {
                y: -24,
                duration: 0.6,
                ease: 'power3.out',
              });
              gsap.to(wordmarkWrapRef.current, {
                opacity: 1,
                y: 0,
                filter: 'blur(0px)',
                duration: 0.65,
                ease: 'power3.out',
              });
            }
          },
        },
        0
      );

      // 75% -> 95% hold then dissolve unified logo right before 100%
      tl.to(
        logoGroupRef.current,
        {
          opacity: 0,
          scale: 0.97,
          duration: 0.45,
          ease: 'power2.inOut',
        },
        2.05
      );

      // At 100%: roll odometer downward & lift black preloader curtain
      tl.call(() => setExitCounter(true), [], 2.4);

      tl.to(
        containerRef.current,
        {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut',
          onComplete: () => {
            setIsDone(true);
            onComplete();
          },
        },
        2.6
      );
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (isDone) return null;

  const padded = String(progress).padStart(3, '0');
  const d1 = Number(padded[0]);
  const d2 = Number(padded[1]);
  const d3 = Number(padded[2]);

  return (
    <div
      ref={containerRef}
      data-testid="preloader"
      className="fixed inset-0 z-[200] flex items-center justify-center bg-[#000000] select-none"
      aria-label="Loading DASH experience"
    >
      {/* Subtle warm ambient lantern radial glow in center */}
      <div
        className="pointer-events-none absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(212,175,55,0.12) 0%, rgba(153,27,27,0.08) 38%, transparent 70%)',
        }}
      />

      {/* Two-Stage Center DASH Logo Reveal */}
      <div
        ref={logoGroupRef}
        className="relative z-10 flex flex-col items-center justify-center px-6 w-56 sm:w-72"
      >
        <div ref={roofWrapRef} className="w-full will-change-transform">
          <DashRoofEmblem
            className="w-full h-auto drop-shadow-[0_0_24px_rgba(212,175,55,0.35)]"
            gradientId="preloader-pagoda-gold"
          />
        </div>
        <div ref={wordmarkWrapRef} className="w-full -mt-4 will-change-transform">
          <DashWordmark
            className="w-full h-auto drop-shadow-[0_0_20px_rgba(212,175,55,0.25)]"
            gradientId="preloader-wordmark-gold"
          />
        </div>
      </div>

      {/* Bottom-Left Lusion-Style 3-Digit Odometer Counter (000 -> 100) */}
      <div
        className="fixed bottom-6 left-6 sm:bottom-8 sm:left-10 z-30 pointer-events-none font-sans font-bold tabular-nums text-5xl sm:text-6xl md:text-7xl text-white leading-none tracking-tight overflow-hidden"
        aria-live="off"
      >
        <div className="inline-flex">
          <OdometerDigitReel digit={d1} exitDown={exitCounter} />
          <OdometerDigitReel digit={d2} exitDown={exitCounter} />
          <OdometerDigitReel digit={d3} exitDown={exitCounter} />
        </div>
      </div>
    </div>
  );
}
