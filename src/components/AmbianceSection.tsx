import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { AMBIANCE_SHOWCASE } from '../data/menuData';
import { useBlurReveal } from '../hooks/useBlurReveal';

export function AmbianceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeftPos = useRef(0);

  useBlurReveal(sectionRef);

  const scrollByCard = (direction: -1 | 1) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 440,
      behavior: 'smooth',
    });
  };

  const onMouseDown = (e: React.MouseEvent) => {
    if (!trackRef.current) return;
    isDragging.current = true;
    startX.current = e.pageX - trackRef.current.offsetLeft;
    scrollLeftPos.current = trackRef.current.scrollLeft;
  };

  const onMouseUpOrLeave = () => {
    isDragging.current = false;
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging.current || !trackRef.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = (x - startX.current) * 1.4;
    trackRef.current.scrollLeft = scrollLeftPos.current - walk;
  };

  return (
    <section
      id="ambiance"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#111114] border-y border-[#D4AF37]/10 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div className="space-y-3">
          <p className="blur-reveal font-mono text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
            Atmosphere &amp; Craft
          </p>
          <h2 className="blur-reveal font-serif text-3xl sm:text-5xl font-semibold text-[#F5F2EB] text-balance">
            Inside the Lantern Room
          </h2>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll ambiance showcase left"
            className="w-11 h-11 rounded-full bg-[#16161A] border border-[#D4AF37]/25 hover:border-[#D4AF37] flex items-center justify-center text-[#F5F2EB] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll ambiance showcase right"
            className="w-11 h-11 rounded-full bg-[#16161A] border border-[#D4AF37]/25 hover:border-[#D4AF37] flex items-center justify-center text-[#F5F2EB] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Horizontal Drag/Scroll Track */}
      <div
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseUp={onMouseUpOrLeave}
        onMouseLeave={onMouseUpOrLeave}
        onMouseMove={onMouseMove}
        className="flex gap-6 overflow-x-auto px-5 sm:px-10 pb-4 snap-x snap-mandatory cursor-grab active:cursor-grabbing select-none"
        style={{ scrollbarWidth: 'none' }}
      >
        {AMBIANCE_SHOWCASE.map((slide, idx) => (
          <article
            key={slide.id}
            className="snap-start shrink-0 w-[85vw] sm:w-[440px] lg:w-[500px] rounded-2xl bg-[#16161A] border border-[#D4AF37]/15 overflow-hidden group"
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-[#09090B]">
              <div className="w-full h-full transition-transform duration-700 group-hover:scale-105">
                <img
                  src={slide.image}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  style={{ objectPosition: slide.imagePosition ?? '50% 50%' }}
                  className={`w-full h-full object-cover ${slide.cropClass ?? ''}`}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#16161A] via-transparent to-black/20" />
            </div>

            <div className="p-6 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-mono tracking-wider uppercase text-[#D4AF37]">
                <span className="tabular-nums">0{idx + 1}.</span>
                <span aria-hidden="true">·</span>
                <span>{slide.subtitle}</span>
              </div>
              <h3 className="font-serif text-2xl font-semibold text-[#F5F2EB]">
                {slide.title}
              </h3>
              <p className="text-sm text-[#A19E95] leading-relaxed">
                {slide.caption}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
