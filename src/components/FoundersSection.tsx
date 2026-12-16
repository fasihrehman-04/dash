import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { CherryBlossomBranch } from './AtmosphereMotifs';
import { FOUNDERS_FALLBACK_URL, FOUNDERS_PHOTO_URL } from '../data/menuData';
import { useBlurReveal } from '../hooks/useBlurReveal';

gsap.registerPlugin(ScrollTrigger);

export function FoundersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [imgSrc, setImgSrc] = useState(FOUNDERS_PHOTO_URL);

  useBlurReveal(sectionRef);

  useEffect(() => {
    if (imgSrc !== FOUNDERS_PHOTO_URL) return;
    const timer = window.setTimeout(() => {
      const el = imgRef.current;
      if (el && (!el.complete || el.naturalWidth === 0)) {
        setImgSrc(FOUNDERS_FALLBACK_URL);
      }
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [imgSrc]);

  useEffect(() => {
    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (reducedMotion || !frameRef.current || !imgRef.current) return;

    const ctx = gsap.context(() => {
      const frameEl = frameRef.current!;
      const imgEl = imgRef.current!;

      gsap.set(frameEl, { clipPath: 'inset(100% 0% 0% 0%)' });
      gsap.set(imgEl, { scale: 1.14 });

      ScrollTrigger.create({
        trigger: frameEl,
        start: 'top 84%',
        onEnter: () => {
          gsap.to(frameEl, {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.2,
            ease: 'power4.out',
            overwrite: 'auto',
          });
          gsap.to(imgEl, {
            scale: 1,
            duration: 1.2,
            ease: 'power4.out',
            overwrite: 'auto',
          });
        },
        onEnterBack: () => {
          gsap.set(frameEl, { clipPath: 'inset(0% 0% 0% 0%)' });
          gsap.set(imgEl, { scale: 1 });
        },
        onLeaveBack: () => {
          gsap.set(frameEl, { clipPath: 'inset(100% 0% 0% 0%)' });
          gsap.set(imgEl, { scale: 1.14 });
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="founders"
      ref={sectionRef}
      className="relative pt-28 pb-24 sm:py-36 bg-[#111114] overflow-hidden"
    >
      <div
        className="pointer-events-none absolute -top-24 -left-24 w-[32rem] h-[32rem] opacity-25"
        style={{
          background:
            'radial-gradient(circle, rgba(220,38,38,0.4) 0%, transparent 70%)',
        }}
      />
      <CherryBlossomBranch
        flip
        className="absolute top-6 right-0 w-64 sm:w-80 opacity-35"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Real Founders' Photo with Bottom-to-Top GSAP Reveal */}
          <div className="lg:col-span-5">
            <div
              ref={frameRef}
              className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden border border-[#D4AF37]/25 shadow-[0_24px_70px_rgba(0,0,0,0.75)] bg-[#09090B]"
            >
              <img
                ref={imgRef}
                src={imgSrc}
                alt="Dawood Hamid and Shoaib, Co-Founders of DASH Lahore"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (imgSrc !== FOUNDERS_FALLBACK_URL) {
                    setImgSrc(FOUNDERS_FALLBACK_URL);
                  }
                }}
                className="w-full h-full object-cover object-top will-change-transform"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    'linear-gradient(to top, rgba(9,9,11,0.9) 0%, rgba(9,9,11,0.2) 38%, transparent 72%)',
                }}
              />
              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-xs sm:text-sm font-medium tracking-wide text-[#F5F2EB]">
                  Dawood Hamid &amp; Shoaib — Co-Founders, DASH Lahore
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Aligned Founders' Story */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden mb-4">
              <p className="line-rise font-mono text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
                OUR STORY · DAWOOD HAMID &amp; SHOAIB
              </p>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[52px] text-[#F5F2EB] leading-[1.12] mb-6 text-balance">
              <span className="block overflow-hidden">
                <span className="line-rise block">
                  From Everyday Stories
                </span>
              </span>
              <span className="block overflow-hidden">
                <span className="line-rise block">
                  to a Culinary Dream.
                </span>
              </span>
            </h2>

            <div className="blur-reveal text-[#B5B0A6] text-base sm:text-lg leading-relaxed space-y-5">
              <p>
                Known across Pakistan on TikTok as{' '}
                <a
                  href="https://www.tiktok.com/@dawoodhamid"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#E5B84B] hover:text-[#F6D365] underline decoration-[#D4AF37]/40 underline-offset-4 transition-colors"
                >
                  @dawoodhamid
                </a>
                , Dawood Hamid built a community around honest, heartfelt
                everyday stories—moments about his father living abroad, family
                memories, and the warmth that brings people together across
                distance.
              </p>
              <p>
                Away from the screen, Dawood and his close friend{' '}
                <span className="text-[#F5F2EB] font-medium">Shoaib</span>{' '}
                shared an obsession with bold Chinese wok cuisine and late-night
                hospitality. What began over countless conversations about spice,
                craft, and gathering around a memorable table grew into{' '}
                <span className="text-[#F5F2EB] font-medium">DASH</span> on
                Lahore–Sheikhupura–Faisalabad Road.
              </p>
              <p>
                Today, every wok-seared plate and warm crimson-lit booth carries
                that same sincerity: unforgettable Chinese flavors served with
                genuine Lahori warmth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
