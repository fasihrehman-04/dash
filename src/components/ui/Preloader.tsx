import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { DashLogo } from '../BrandLogo';

interface PreloaderProps {
  onComplete: () => void;
  targetLogoRef: React.RefObject<HTMLAnchorElement | null>;
}

const REEL_DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0];

function OdometerDigitReel({ rowIndex }: { rowIndex: number }) {
  return (
    <span className="inline-block h-[1.2em] w-[0.68em] overflow-hidden align-top">
      <span
        className="flex flex-col transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-transform"
        style={{
          transform: `translateY(-${(rowIndex * 100) / REEL_DIGITS.length}%)`,
        }}
      >
        {REEL_DIGITS.map((d, idx) => (
          <span
            key={idx}
            className="flex items-center justify-center h-[1.2em] w-[0.68em] leading-none shrink-0"
          >
            {d}
          </span>
        ))}
      </span>
    </span>
  );
}

export function Preloader({ onComplete, targetLogoRef }: PreloaderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);
  const logoGroupRef = useRef<HTMLDivElement>(null);
  const odometerRef = useRef<HTMLDivElement>(null);

  const [progress, setProgress] = useState(0);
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
      gsap.set(logoGroupRef.current, {
        opacity: 0,
        scale: 0.92,
        filter: 'blur(10px)',
      });

      const tl = gsap.timeline();

      // 0% -> 85%: Complete DASH golden logo fades & un-blurs into center
      tl.to(
        logoGroupRef.current,
        {
          opacity: 1,
          scale: 1,
          filter: 'blur(0px)',
          duration: 1.25,
          ease: 'power3.out',
        },
        0.1
      );

      // Forward-rolling Lusion-style 3-digit odometer milestones (000 -> 024 -> 056 -> 089 -> 100)
      tl.call(() => setProgress(24), [], 0.28);
      tl.call(() => setProgress(56), [], 0.72);
      tl.call(() => setProgress(89), [], 1.18);
      tl.call(() => setProgress(100), [], 1.65);

      // At 100%: drop odometer cleanly downward via GSAP inside its overflow-hidden mask
      if (odometerRef.current) {
        tl.to(
          odometerRef.current,
          {
            yPercent: 115,
            opacity: 0,
            duration: 0.42,
            ease: 'power3.in',
          },
          2.1
        );
      }

      // Fade out pitch-black backdrop AND simultaneously glide center logo into navbar target rect
      tl.add(() => {
        const logoEl = logoGroupRef.current;
        const targetEl = targetLogoRef.current;

        gsap.to(backdropRef.current, {
          opacity: 0,
          duration: 0.75,
          ease: 'power2.inOut',
        });

        if (logoEl && targetEl) {
          const fromRect = logoEl.getBoundingClientRect();
          const toRect = targetEl.getBoundingClientRect();

          const dx =
            toRect.left + toRect.width / 2 - (fromRect.left + fromRect.width / 2);
          const dy =
            toRect.top + toRect.height / 2 - (fromRect.top + fromRect.height / 2);
          const scaleFactor =
            fromRect.height > 0 ? toRect.height / fromRect.height : 0.35;

          gsap.to(logoEl, {
            x: dx,
            y: dy,
            scale: scaleFactor,
            duration: 0.8,
            ease: 'power3.inOut',
            onComplete: () => {
              onComplete();
              gsap.to(logoEl, {
                opacity: 0,
                duration: 0.15,
                onComplete: () => setIsDone(true),
              });
            },
          });
        } else {
          gsap.delayedCall(0.75, () => {
            onComplete();
            setIsDone(true);
          });
        }
      }, 2.25);
    }, containerRef);

    return () => ctx.revert();
  }, [onComplete, targetLogoRef]);

  if (isDone) return null;

  const isComplete = progress >= 100;
  const padded = String(progress).padStart(3, '0');
  const d1 = Number(padded[0]);
  const d2 = isComplete ? 10 : Number(padded[1]);
  const d3 = isComplete ? 10 : Number(padded[2]);

  return (
    <div
      ref={containerRef}
      data-testid="preloader"
      className="fixed inset-0 z-[200] flex items-center justify-center pointer-events-auto select-none"
      aria-label="Loading DASH experience"
    >
      {/* Pitch-black backdrop that fades smoothly (opacity 1 -> 0) */}
      <div
        ref={backdropRef}
        className="absolute inset-0 bg-[#000000]"
      >
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(220,38,38,0.18) 0%, rgba(212,175,55,0.09) 32%, transparent 68%)',
          }}
        />
      </div>

      {/* Centered Complete DASH Logo that glides into top-left navbar slot */}
      <div
        ref={logoGroupRef}
        className="relative z-20 flex items-center justify-center will-change-transform"
      >
        <DashLogo
          size="lg"
          gradientId="preloader-dash-gold"
          className="drop-shadow-[0_0_28px_rgba(212,175,55,0.3)]"
        />
      </div>

      {/* Bottom-Left 3-Digit Odometer Counter (000 -> 100) */}
      <div
        className="fixed bottom-6 left-6 sm:bottom-8 sm:left-10 z-30 pointer-events-none overflow-hidden"
        aria-live="off"
      >
        <div
          ref={odometerRef}
          data-testid="preloader-odometer"
          className="inline-flex font-sans font-bold tabular-nums text-5xl sm:text-6xl md:text-7xl text-white tracking-tight will-change-transform"
        >
          <OdometerDigitReel rowIndex={d1} />
          <OdometerDigitReel rowIndex={d2} />
          <OdometerDigitReel rowIndex={d3} />
        </div>
      </div>
    </div>
  );
}
