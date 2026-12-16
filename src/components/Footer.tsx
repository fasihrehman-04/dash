import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DashLogo } from './BrandLogo';
import { CherryBlossomBranch } from './AtmosphereMotifs';
import { RESTAURANT_INFO } from '../data/menuData';

interface FooterProps {
  onOpenCart: () => void;
}

export function Footer({ onOpenCart }: FooterProps) {
  return (
    <footer className="relative bg-[#070709] border-t border-[#D4AF37]/15 pt-20 pb-12 overflow-hidden">
      {/* Warm ambient crimson halo at bottom */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[56rem] h-[22rem] opacity-25"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(220,38,38,0.45), transparent 70%)',
        }}
      />
      <CherryBlossomBranch className="absolute bottom-0 right-0 w-72 opacity-25 -scale-x-100" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-10 space-y-16">
        {/* Top Row: Oversized Interactive Golden DASH Signature + Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-block transition-transform duration-500 hover:scale-[1.03]">
              <DashLogo size="xl" gradientId="footer-dash-gold" />
            </div>
            <p className="text-sm sm:text-base text-[#A19E95] max-w-md leading-relaxed">
              Modern Chinese Dining &amp; Wok Kitchen crafted by Dawood Hamid
              &amp; Shoaib. Bold wok fire, intimate crimson lanterns, and
              hospitality rooted in real stories.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 text-sm">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
                Dining Room
              </p>
              <p className="text-[#F5F2EB]">{RESTAURANT_INFO.address}</p>
              <p className="text-[#A19E95] font-mono tabular-nums">
                {RESTAURANT_INFO.hours}
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
                Order &amp; Connect
              </p>
              <div className="flex flex-col items-start gap-2.5">
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="inline-flex items-center gap-1.5 text-[#E5B84B] hover:text-[#F6D365] font-medium transition-colors cursor-pointer"
                >
                  <span>Order on WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
                <a
                  href={RESTAURANT_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A19E95] hover:text-[#F5F2EB] transition-colors"
                >
                  TikTok ({RESTAURANT_INFO.tiktokHandle})
                </a>
                <a
                  href={RESTAURANT_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A19E95] hover:text-[#F5F2EB] transition-colors"
                >
                  Instagram ({RESTAURANT_INFO.instagramHandle})
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-8 border-t border-[#D4AF37]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A19E95]">
          <p>© {new Date().getFullYear()} DASH Modern Chinese. All rights reserved.</p>
          <p className="font-mono">{RESTAURANT_INFO.phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
