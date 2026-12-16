import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Flame, Minus, Plus, Sparkles } from 'lucide-react';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/menuData';
import {
  buildSingleItemWhatsAppUrl,
  CartEntry,
  formatPKR,
} from '../utils/cartLogic';
import { useBlurReveal } from '../hooks/useBlurReveal';

interface MenuSectionProps {
  cart: CartEntry[];
  onAdd: (item: MenuItem) => void;
  onUpdateQty: (itemId: string, delta: number) => void;
}

function DishVisual({ item }: { item: MenuItem }) {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0D10]">
      {!imgFailed ? (
        <div className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105">
          <img
            src={item.image}
            alt={item.name}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            style={{ objectPosition: item.imagePosition ?? '50% 50%' }}
            className={`w-full h-full object-cover ${item.cropClass ?? ''}`}
          />
        </div>
      ) : (
        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#16161A] via-[#09090B] to-[#1D0B0E] p-6 text-center">
          <span className="font-serif text-xl text-[#E5B84B]">{item.name}</span>
        </div>
      )}

      {item.visualTone === 'elixir-crimson' && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#450A0A]/55 via-transparent to-[#EF4444]/20 mix-blend-multiply" />
      )}
      {item.visualTone === 'elixir-matcha' && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#064E3B]/45 via-transparent to-[#D4AF37]/15 mix-blend-multiply" />
      )}
      {item.visualTone === 'dessert-gold' && (
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#451A03]/40 via-transparent to-[#F6D365]/15 mix-blend-multiply" />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#131317] via-transparent to-black/20" />
    </div>
  );
}

export function MenuSection({ cart, onAdd, onUpdateQty }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('All');
  const sectionRef = useRef<HTMLElement>(null);
  useBlurReveal(sectionRef);

  const filteredItems =
    activeCategory === 'All'
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.category === activeCategory);

  const getQty = (id: string) =>
    cart.find((entry) => entry.item.id === id)?.quantity ?? 0;

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative py-24 sm:py-32 bg-[#09090B]"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Section Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-3">
            <div className="overflow-hidden">
              <p className="line-rise font-mono text-xs tracking-[0.22em] uppercase text-[#D4AF37]">
                Curated Kitchen Offerings
              </p>
            </div>
            <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#F5F2EB] text-balance">
              <span className="block overflow-hidden">
                <span className="line-rise block">The DASH Menu</span>
              </span>
            </h2>
          </div>
          <p className="blur-reveal text-sm sm:text-base text-[#A19E95] max-w-md">
            Prepared fresh to order in blazing carbon-steel woks. Add multiple
            dishes to your bag or order any dish directly on WhatsApp.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Menu categories"
          className="flex flex-wrap items-center gap-2 p-1.5 rounded-2xl bg-[#16161A] border border-[#D4AF37]/15 mb-12 w-fit max-w-full"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37] ${
                  isActive
                    ? 'text-[#09090B]'
                    : 'text-[#A19E95] hover:text-[#F5F2EB]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-category-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#F6D365] via-[#E5B84B] to-[#D4AF37]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Dish Grid */}
        <div
          data-testid="menu-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8"
        >
          {filteredItems.map((item) => {
            const qty = getQty(item.id);
            const attributes = [
              item.category,
              item.isChefSignature ? "Chef's Signature" : null,
              item.isSpicy ? 'Spicy' : null,
            ].filter(Boolean);

            const directWaUrl = buildSingleItemWhatsAppUrl(item, qty > 0 ? qty : 1);

            return (
              <article
                key={item.id}
                data-testid={`dish-card-${item.id}`}
                className="group flex flex-col rounded-2xl bg-[#131317] border border-[#D4AF37]/15 hover:border-[#D4AF37]/45 transition-all duration-300 overflow-hidden"
              >
                <DishVisual item={item} />

                <div className="flex flex-col flex-1 justify-between p-6 space-y-5">
                  <div className="space-y-2.5">
                    <div className="flex items-center flex-wrap gap-1.5 text-[11px] font-mono uppercase tracking-[0.14em] text-[#D4AF37]">
                      {attributes.map((attr, idx) => (
                        <React.Fragment key={attr}>
                          {idx > 0 && (
                            <span className="text-[#A19E95]/50" aria-hidden="true">
                              ·
                            </span>
                          )}
                          <span
                            className={
                              attr === 'Spicy'
                                ? 'inline-flex items-center gap-1 text-[#EF4444]'
                                : attr === "Chef's Signature"
                                  ? 'inline-flex items-center gap-1 text-[#E5B84B]'
                                  : 'text-[#A19E95]'
                            }
                          >
                            {attr === "Chef's Signature" && (
                              <Sparkles className="w-3 h-3" aria-hidden="true" />
                            )}
                            {attr === 'Spicy' && (
                              <Flame className="w-3 h-3" aria-hidden="true" />
                            )}
                            {attr}
                          </span>
                        </React.Fragment>
                      ))}
                    </div>

                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-serif text-2xl font-semibold text-[#F5F2EB] leading-snug">
                        {item.name}
                      </h3>
                      <span className="font-mono text-sm font-semibold tabular-nums text-[#E5B84B] whitespace-nowrap shrink-0">
                        {formatPKR(item.price)}
                      </span>
                    </div>

                    <p className="text-sm text-[#A19E95] leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  {/* Dual Action Footer: Add to Cart / Stepper + Direct Per-Product WhatsApp */}
                  <div className="flex items-center gap-2.5 pt-4 border-t border-[#D4AF37]/10">
                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => onAdd(item)}
                        aria-label={`Add ${item.name} to cart`}
                        className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full bg-[#1C1C22] hover:bg-[#D4AF37] text-[#F5F2EB] hover:text-[#09090B] border border-[#D4AF37]/30 hover:border-[#D4AF37] text-xs font-semibold tracking-wide transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4AF37]"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Add to Cart</span>
                      </button>
                    ) : (
                      <div
                        className="flex-1 inline-flex items-center justify-between gap-1 p-1 rounded-full bg-[#1C1C22] border border-[#D4AF37]/50"
                        role="group"
                        aria-label={`Quantity controls for ${item.name}`}
                      >
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, -1)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[#F5F2EB] hover:bg-[#D4AF37] hover:text-[#09090B] transition-colors cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-center font-mono text-xs font-semibold tabular-nums text-[#E5B84B]">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(item.id, 1)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[#F5F2EB] hover:bg-[#D4AF37] hover:text-[#09090B] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    )}

                    <a
                      href={directWaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Order ${item.name} on WhatsApp`}
                      className="inline-flex items-center justify-center gap-1 px-3.5 py-2.5 rounded-full bg-gradient-to-r from-[#F6D365] via-[#E5B84B] to-[#D4AF37] text-[#09090B] text-xs font-semibold tracking-wide hover:brightness-110 transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D365]"
                    >
                      <span>Order on WhatsApp</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
