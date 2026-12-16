import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { DashLogo } from './BrandLogo';
import { CherryBlossomBranch } from './AtmosphereMotifs';
import { RESTAURANT_INFO, WHATSAPP_NUMBER } from '../data/menuData';

interface FooterProps {
  onOpenCart: () => void;
}

export function Footer({ onOpenCart }: FooterProps) {
  const directWhatsappHref = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Assalam-o-Alaikum DASH! I would like to place an order or reserve a table.'
  )}`;

  return (
    <footer
      id="footer"
      className="relative bg-[#070709] border-t border-[#D4AF37]/15 pt-20 pb-12 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/2 -translate-x-1/2 w-[56rem] h-[22rem] opacity-25"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(220,38,38,0.45), transparent 70%)',
        }}
      />
      <CherryBlossomBranch className="absolute bottom-0 right-0 w-72 opacity-25 -scale-x-100" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-10 space-y-16">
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
              <p className="text-[#F5F2EB] leading-relaxed">
                {RESTAURANT_INFO.address}
              </p>
              <p className="text-[#A19E95] font-mono tabular-nums pt-1">
                {RESTAURANT_INFO.hours}
              </p>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#D4AF37]">
                Order &amp; Connect
              </p>
              <div className="flex flex-col items-start gap-2.5">
                <a
                  href={directWhatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[#E5B84B] hover:text-[#F6D365] font-medium transition-colors"
                >
                  <span>WhatsApp ({RESTAURANT_INFO.phoneDisplay})</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={onOpenCart}
                  className="text-[#A19E95] hover:text-[#F5F2EB] transition-colors cursor-pointer"
                >
                  Open Order Bag
                </button>
                <a
                  href={RESTAURANT_INFO.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#A19E95] hover:text-[#F5F2EB] transition-colors"
                >
                  TikTok ({RESTAURANT_INFO.tiktokHandle})
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-[#D4AF37]/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#A19E95]">
          <p>© {new Date().getFullYear()} DASH Modern Chinese. All rights reserved.</p>
          <p className="font-mono tabular-nums">{RESTAURANT_INFO.phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
