import React, { useRef } from 'react';
import { CherryBlossomBranch } from './AtmosphereMotifs';
import { useBlurReveal } from '../hooks/useBlurReveal';

export function FoundersSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useBlurReveal(sectionRef);

  return (
    <section
      id="founders"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#111114] overflow-hidden"
    >
      {/* Ambient crimson rim halo */}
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

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Column: Portrait in Double Golden Pagoda Corner Frame */}
          <div className="lg:col-span-5 flex">
            <div className="blur-reveal relative w-full min-h-[420px] lg:min-h-full p-3 bg-[#16161A] border border-[#D4AF37]/20 rounded-2xl">
              {/* Double golden pagoda corner brackets */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-[#E5B84B] rounded-tl-md"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2 -right-2 w-8 h-8 border-t-2 border-r-2 border-[#E5B84B] rounded-tr-md"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -left-2 w-8 h-8 border-b-2 border-l-2 border-[#E5B84B] rounded-bl-md"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-[#E5B84B] rounded-br-md"
              />

              <div className="relative w-full h-full min-h-[400px] overflow-hidden rounded-xl bg-[#09090B]">
                <img
                  src="/src/assets/images/founders_dawood_shoaib_1797413574289.jpg"
                  alt="DASH co-founders Dawood Hamid and Shoaib inside the crimson-lit dining room"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-[24%_18%] scale-[1.06]"
                />
                {/* Soft crimson rim & edge shadow so the portrait blends naturally */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(9,9,11,0.88) 0%, rgba(9,9,11,0.18) 42%, transparent 72%), linear-gradient(to left, rgba(9,9,11,0.94) 0%, rgba(9,9,11,0.72) 22%, transparent 48%)',
                  }}
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="font-serif text-xl font-semibold text-[#F5F2EB]">
                      Dawood Hamid &amp; Shoaib
                    </p>
                    <p className="text-xs font-mono tracking-wider text-[#E5B84B]">
                      Co-Founders · DASH
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Authentic Narrative */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <p className="blur-reveal font-mono text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
              Our Founders · Dawood Hamid &amp; Shoaib
            </p>

            <h2 className="blur-reveal font-serif text-3xl sm:text-5xl font-semibold leading-[1.12] text-[#F5F2EB] text-balance">
              From Everyday Stories to a Culinary Dream.
            </h2>

            <div className="blur-reveal space-y-4 text-[#A19E95] text-base sm:text-[17px] leading-relaxed">
              <p>
                Long before the woks roared in Gulberg, millions knew{' '}
                <span className="text-[#F5F2EB] font-medium">Dawood Hamid</span>{' '}
                from late-night TikTok stories—candid, heartfelt moments about
                his father living abroad, family banter, and the small rituals
                that keep people close across miles.
              </p>
              <p>
                Off-camera, Dawood and his lifelong friend{' '}
                <span className="text-[#F5F2EB] font-medium">Shoaib</span>{' '}
                shared an obsession with late-night Chinese street food and
                banquet hospitality. Over countless midnight runs for steaming
                dumplings and smoky chow mein, they sketched a restaurant that
                felt as personal as Dawood&apos;s stories yet as elevated as a
                Shanghai supper club.
              </p>
              <p>
                <span className="text-[#F5F2EB] font-medium">DASH</span> is that
                table come to life: deep obsidian stone, warm red silk lanterns,
                and uncompromising 900°F wok craft built for evenings worth
                remembering.
              </p>
            </div>

            {/* Clean Hairline Quote Callout (No thick left accent stripe) */}
            <blockquote className="blur-reveal mt-2 p-6 rounded-2xl bg-[#16161A] border border-[#D4AF37]/20">
              <p className="font-serif italic text-xl sm:text-2xl text-[#F5F2EB] leading-snug">
                &ldquo;We wanted DASH to feel like coming home after a long
                year away—only the lights are warmer, the wok is hotter, and
                every plate arrives like a celebration.&rdquo;
              </p>
              <footer className="mt-3 text-xs font-mono tracking-widest uppercase text-[#E5B84B]">
                — Dawood Hamid &amp; Shoaib
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
