import React, { useCallback, useState } from 'react';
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

  // Keep MENU_ITEMS referenced cleanly for runtime integrity
  void MENU_ITEMS;

  return (
    <SmoothScrollProvider>
      <div className="min-h-screen bg-[#09090B] text-[#F5F2EB] relative">
        <Preloader onComplete={handlePreloaderComplete} />
        <DriftingPetals />

        <Navbar
          cartCount={totalCartItems}
          onOpenCart={() => setCartOpen(true)}
          logoVisible={preloaderDone}
        />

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
