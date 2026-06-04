import React, { useState, useEffect } from 'react';
import NavBar from './components/NavBar';
import HeroSection from './components/HeroSection';
import ModBench from './components/ModBench';
import TechSpecs from './components/TechSpecs';
import UnboxingSection from './components/UnboxingSection';
import CartSidebar from './components/CartSidebar';
import FirmwareView from './components/FirmwareView';
import { Tab, CartItem, CustomizerState } from './types';
import { audio } from './lib/audio';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('home');
  const [isAudioMuted, setIsAudioMuted] = useState(true);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Initialize custom states for the high-end Venom-X customizer
  const [customizer, setCustomizer] = useState<CustomizerState>({
    glowMode: 'steady',
    bassBoostActive: false,
    filterLevel: 60,
    coolingActive: true,
    activeLedProfile: {
      id: 'neon-green',
      name: 'Radioactive Green',
      color: '#39FF14',
      lightClass: 'bg-[#39FF14]',
      glowClass: 'shadow-[0_0_20px_#39FF14]',
    },
  });

  // Handle first user gesture to initialize synth audio cleanly without auto-playing browsers blockers
  useEffect(() => {
    const handleFirstGesture = () => {
      // By default, system is muted until they explicitly click any link or the mute switcher
      audio.init();
      window.removeEventListener('click', handleFirstGesture);
    };
    window.addEventListener('click', handleFirstGesture);
    return () => window.removeEventListener('click', handleFirstGesture);
  }, []);

  const handleEstablishAudioLink = () => {
    setIsAudioMuted(false);
    audio.setMute(false);
    audio.playClick();
  };

  const handleAddCustomToCart = (customState: CustomizerState) => {
    // Generate unique ID based on customization parameters
    const paramId = `${customState.activeLedProfile.id}-${customState.glowMode}-${customState.filterLevel}`;
    
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === paramId);
      if (existing) {
        return prev.map((item) =>
          item.id === paramId ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        const newItem: CartItem = {
          id: paramId,
          productId: 'venom-x',
          name: 'TOXIK Venom-X Custom',
          basePrice: 299, // High-end premium tactical audio unit base price
          quantity: 1,
          customization: {
            glowMode: customState.glowMode,
            ledColorName: customState.activeLedProfile.name,
            ledColorCode: customState.activeLedProfile.color,
            bassBoostActive: customState.bassBoostActive,
            filterLevel: customState.filterLevel,
          },
        };
        return [...prev, newItem];
      }
    });

    setIsCartOpen(true); // Auto-slide cart sidebar for positive UX feedback
  };

  const handleRemoveCartItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleUpdateCartQuantity = (id: string, qty: number) => {
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: qty } : item))
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleExploreLab = () => {
    audio.playClick();
    setActiveTab('lab');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToSpecs = () => {
    audio.playClick();
    setActiveTab('home');
    setTimeout(() => {
      const specsElement = document.getElementById('tech-specs-section');
      if (specsElement) {
        specsElement.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen text-white bg-black select-none relative">
      
      {/* GLOBAL BACKGROUND INTERACTIVE STATIC GRID */}
      <div className="fixed inset-0 cyber-grid pointer-events-none z-0"></div>

      {/* CORE HUD NAVBAR */}
      <NavBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        isAudioMuted={isAudioMuted}
        setIsAudioMuted={setIsAudioMuted}
      />

      {/* INTERACTIVE COMPONENT SWITCHING ROUTER */}
      <main className="relative z-10">
        {activeTab === 'home' && (
          <div className="space-y-0">
            {/* 1. HERO SHIELD LANDING */}
            <HeroSection
              onInteract={handleEstablishAudioLink}
              isAudioMuted={isAudioMuted}
              onExploreLab={handleExploreLab}
              onScrollToSpecs={handleScrollToSpecs}
            />

            {/* 2. CHASSIS SCHEMATIC DIAGRAMS */}
            <TechSpecs />

            {/* 3. COURIER CARGO UNBOXING REVEALS */}
            <UnboxingSection />
          </div>
        )}

        {activeTab === 'lab' && (
          <ModBench
            customizer={customizer}
            setCustomizer={setCustomizer}
            onAddCustomToCart={handleAddCustomToCart}
            isAudioMuted={isAudioMuted}
            setIsAudioMuted={setIsAudioMuted}
          />
        )}

        {activeTab === 'firmware' && (
          <FirmwareView />
        )}
      </main>

      {/* FOOTER TERMINAL TELEMETRY MARGINS */}
      <footer className="relative z-10 bottom-0 left-0 w-full py-6 px-4 bg-black border-t border-stone-900 select-none">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center text-[10px] font-mono text-stone-500 gap-4">
          <div className="flex items-center gap-1.5 uppercase">
            <span>TOXIK COGNITIVE GEAR TERMINAL</span>
            <span className="text-toxic-neon">● ENCRYPTION ON</span>
          </div>
          <div className="text-center sm:text-right uppercase">
            <span>DEVELOPED FOR THE COGNITIVE UNDERGROUND // FACTION LABS v4.5</span>
          </div>
        </div>
      </footer>

      {/* SLIDE-OUT CONTROL CART INVENTORY */}
      <CartSidebar
        cartItems={cartItems}
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveCartItem}
        onUpdateQuantity={handleUpdateCartQuantity}
        onClearCart={handleClearCart}
      />

    </div>
  );
}
