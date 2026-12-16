import React, { useCallback, useRef, useState } from 'react';
import { MENU_ITEMS, MenuItem } from './data/menuData';
import {
  addToCart,
  CartEntry,
  getCartTotalCount,
  removeFromCart,
  updateCartQuantity,
} from './utils/cartLogic';
import { SmoothScrollProvider } from './components/SmoothScrollProvider';
import { Preloader } from './components/ui/Preloader';
import GradualBlur from './components/ui/GradualBlur';
import { DriftingPetals } from './components/AtmosphereMotifs';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { StatementSection } from './components/StatementSection';
import { FoundersSection } from './components/FoundersSection';
import { MenuSection } from './components/MenuSection';
import { AmbianceSection } from './components/AmbianceSection';
import { ReviewsSection } from './components/ReviewsSection';
import { Footer } from './components/Footer';
import { CartDrawer } from './components/CartDrawer';

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const navbarLogoRef = useRef<HTMLAnchorElement>(null);

  const handlePreloaderComplete = useCallback(() => {
    setPreloaderDone(true);
  }, []);

  const handleAddToCart = (item: MenuItem) => {
    setCart((prev) => addToCart(prev, item));
  };

  const handleUpdateQty = (itemId: string, delta: number) => {
    setCart((prev) => updateCartQuantity(prev, itemId, delta));
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prev) => removeFromCart(prev, itemId));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartItems = getCartTotalCount(cart);
  void MENU_ITEMS;

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] relative">
        <Preloader
          onComplete={handlePreloaderComplete}
          targetLogoRef={navbarLogoRef}
        />

        {/* Global Top-Edge Gradual Scroll Blur mounted below z-50 header */}
        <GradualBlur
          target="page"
          position="top"
          height="7.5rem"
          strength={2}
          layers={8}
          curve="bezier"
          exponential={true}
          autoHide={true}
          zIndex={40}
        />

        <DriftingPetals />

        <Navbar
          cartCount={totalCartItems}
          onOpenCart={() => setCartOpen(true)}
          logoVisible={preloaderDone}
          logoRef={navbarLogoRef}
        />

        {/* Main Viewport Shell with Smooth Shift/Dim when Cart Drawer Opens */}
        <div
          style={{
            transform: cartOpen ? 'translateX(-24px)' : 'translateX(0px)',
            filter: cartOpen ? 'brightness(0.75)' : 'brightness(1)',
            transition:
              'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1), filter 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        >
          <main>
            <HeroSection onOpenCart={() => setCartOpen(true)} />
            <StatementSection />
            <FoundersSection />
            <MenuSection
              cart={cart}
              onAdd={handleAddToCart}
              onUpdateQty={handleUpdateQty}
            />
            <AmbianceSection />
            <ReviewsSection />
          </main>

          <Footer onOpenCart={() => setCartOpen(true)} />
        </div>

        <CartDrawer
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onRemoveItem={handleRemoveItem}
          onClearCart={handleClearCart}
        />
      </div>
    </SmoothScrollProvider>
  );
}
