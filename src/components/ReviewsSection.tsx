import React, { useRef, useState } from 'react';
import { GUEST_REVIEWS, GuestReview } from '../data/menuData';
import { useBlurReveal } from '../hooks/useBlurReveal';

function SpotlightReviewCard({
  review,
  index,
}: {
  review: GuestReview;
  index: number;
}) {
  const cardRef = useRef<HTMLElement>(null);
  const [coords, setCoords] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      active: true,
    });
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
      className="blur-reveal sticky rounded-3xl p-7 sm:p-10 bg-[#141418] border border-[#D4AF37]/20 transition-transform duration-300 hover:-translate-y-1 overflow-hidden"
      style={{ top: `${92 + index * 24}px` }}
    >
      {/* Golden perimeter spotlight glow on hover */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: coords.active ? 1 : 0,
          background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(212, 175, 55, 0.14), transparent 65%)`,
        }}
      />

      <div className="relative z-10 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-[#D4AF37]">
          <span>{review.dishOrdered}</span>
          <span className="text-[#A19E95]">{review.dateLabel}</span>
        </div>

        <p className="font-serif text-xl sm:text-2xl text-[#F5F2EB] leading-relaxed">
          &ldquo;{review.quote}&rdquo;
        </p>

        <div className="pt-4 border-t border-[#D4AF37]/15 flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold text-sm text-[#F5F2EB]">
              {review.guestName}
            </p>
            <p className="text-xs text-[#A19E95] mt-0.5">{review.role}</p>
          </div>
          <span className="font-mono text-xs text-[#E5B84B] tabular-nums">
            5.0 / 5.0
          </span>
        </div>
      </div>
    </article>
  );
}

export function ReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  useBlurReveal(sectionRef);

  return (
    <section
      id="reviews"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#09090B]"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Sticky Editorial Intro */}
        <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
          <p className="blur-reveal font-mono text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
            Guest Reflections
          </p>
          <h2 className="blur-reveal font-serif text-3xl sm:text-5xl font-semibold text-[#F5F2EB] leading-[1.12] text-balance">
            Evenings Remembered at the Table
          </h2>
          <p className="blur-reveal text-sm sm:text-base text-[#A19E95] leading-relaxed">
            Whether it is an anniversary dinner beneath the silk lanterns or
            late-night truffle hargow with friends, guests return for the heat
            of the wok and the warmth of our hosts.
          </p>
        </div>

        {/* Right Stacking Spotlight Cards */}
        <div className="lg:col-span-7 space-y-6">
          {GUEST_REVIEWS.map((review, index) => (
            <SpotlightReviewCard key={review.id} review={review} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
