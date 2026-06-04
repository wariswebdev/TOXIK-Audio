import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Terminal, ShoppingBag } from 'lucide-react';
import { Tab } from '../types';
import { audio } from '../lib/audio';
import { motion } from 'motion/react';

interface NavBarProps {
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
  cartCount: number;
  onOpenCart: () => void;
  isAudioMuted: boolean;
  setIsAudioMuted: (muted: boolean) => void;
}

export default function NavBar({
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  isAudioMuted,
  setIsAudioMuted,
}: NavBarProps) {
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const [tickerOffset, setTickerOffset] = useState(0);

  // Mute Toggle sound synchronization
  const handleToggleMute = () => {
    const newState = !isAudioMuted;
    setIsAudioMuted(newState);
    audio.setMute(newState);
    
    // Play test click if unmuting
    if (!newState) {
      setTimeout(() => {
        audio.playClick();
      }, 50);
    }
  };

  const handleLinkClick = (tab: Tab) => {
    audio.playClick();
    setActiveTab(tab);
  };

  const handleLinkHover = (id: string | null) => {
    if (id) {
      audio.playHoverClick();
    }
    setHoveredLink(id);
  };

  return (
    <header className="fixed top-0 left-0 w-full z-40 bg-black/90 border-b border-toxic-neon/20 backdrop-blur-md">
      {/* MONOSPACE SYSTEM STATUS TICKER */}
      <div className="w-full bg-black border-b border-toxic-neon/10 py-1 overflow-hidden select-none">
        <div className="flex whitespace-nowrap text-[10px] uppercase font-mono tracking-widest text-[#39FF14]/85">
          <div className="animate-infinite-scroll flex gap-8 shrink-0">
            <span>[ SYSTEM: CORE_ONLINE ]</span>
            <span>//</span>
            <span>[ DRIVERS: OPTIMIZED v4.19 ]</span>
            <span>//</span>
            <span>[ BATTERY LEVEL: 100% ]</span>
            <span>//</span>
            <span>[ LIQUID THERMALS: ICY (22°C) ]</span>
            <span>//</span>
            <span>[ SECURE SHELL DETECTED ]</span>
            <span>//</span>
            <span>[ ANC SHIELD: 100% COGNITIVE VOID ]</span>
            <span>//</span>
            <span>[ LED CORE STATUS: SYNCED ]</span>
            <span>//</span>
          </div>
          <div className="animate-infinite-scroll flex gap-8 shrink-0" aria-hidden="true">
            <span>[ SYSTEM: CORE_ONLINE ]</span>
            <span>//</span>
            <span>[ DRIVERS: OPTIMIZED v4.19 ]</span>
            <span>//</span>
            <span>[ BATTERY LEVEL: 100% ]</span>
            <span>//</span>
            <span>[ LIQUID THERMALS: ICY (22°C) ]</span>
            <span>//</span>
            <span>[ SECURE SHELL DETECTED ]</span>
            <span>//</span>
            <span>[ ANC SHIELD: 100% COGNITIVE VOID ]</span>
            <span>//</span>
            <span>[ LED CORE STATUS: SYNCED ]</span>
            <span>//</span>
          </div>
        </div>
      </div>

      {/* CORE HUD NAVIGATION */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* LOGO */}
        <div 
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-2 cursor-pointer select-none group"
          id="nav-logo"
        >
          <div className="relative w-8 h-8 flex items-center justify-center border border-toxic-neon text-toxic-neon font-mono font-bold text-lg overflow-hidden glow-border">
            <span className="relative z-10 font-orbitron">T</span>
            <div className="absolute inset-0 bg-toxic-neon/10 translate-y-full hover:translate-y-0 duration-300"></div>
          </div>
          <div className="flex flex-col">
            <span className="font-orbitron text-xl font-black tracking-widest text-white group-hover:text-toxic-neon transition-colors duration-300">
              TOXIK
            </span>
            <span className="text-[8px] tracking-[0.4em] text-toxic-lime font-mono -mt-1 font-bold">
              FACTION GEAR
            </span>
          </div>
        </div>

        {/* HUD NAV LINKS */}
        <nav className="hidden md:flex items-center gap-6 font-orbitron font-semibold text-xs text-stone-400">
          {(['home', 'lab', 'firmware'] as Tab[]).map((tab) => {
            const label = tab === 'home' ? 'PRODUCTS' : tab === 'lab' ? 'THE LAB' : 'FIRMWARE';
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                id={`nav-${tab}`}
                onClick={() => handleLinkClick(tab)}
                onMouseEnter={() => handleLinkHover(tab)}
                onMouseLeave={() => handleLinkHover(null)}
                className={`px-3 py-1.5 border border-transparent transition-all duration-300 select-none relative uppercase ${
                  isActive
                    ? 'text-toxic-neon border-toxic-neon/30 bg-toxic-neon/5 glow-text'
                    : 'hover:text-toxic-neon hover:border-toxic-neon/20 hover:bg-toxic-neon/5 duration-100'
                }`}
              >
                {/* Glitch active mask */}
                {hoveredLink === tab && (
                  <span className="absolute inset-0 bg-toxic-neon/10 text-toxic-neon flex items-center justify-center pointer-events-none glitch-active">
                    [ {label} ]
                  </span>
                )}
                <span className={isActive ? 'opacity-100' : ''}>
                  [ {label} ]
                </span>
              </button>
            );
          })}
        </nav>

        {/* USER UTILS: MUTE TOGGLE & INVENTORY CART */}
        <div className="flex items-center gap-4">
          <button
            id="audio-mute-toggle"
            onClick={handleToggleMute}
            className={`w-10 h-10 border flex items-center justify-center transition-all duration-300 cursor-pointer ${
              isAudioMuted
                ? 'border-red-500/40 text-red-500 bg-red-950/10 hover:border-red-400'
                : 'border-toxic-neon/40 text-toxic-neon bg-toxic-neon/5 hover:border-toxic-neon hover:shadow-[0_0_12px_rgba(57,255,20,0.3)]'
            }`}
            title={isAudioMuted ? "Enable Audio Link" : "Mute Sound"}
          >
            {isAudioMuted ? <VolumeX size={16} /> : <Volume2 size={16} className="animate-pulse" />}
          </button>

          {/* MOBILE NAV TOGGLE (simplified integration) */}
          <button
            id="cart-trigger-button"
            onClick={() => {
              audio.playClick();
              onOpenCart();
            }}
            className="h-10 px-4 border border-toxic-neon/40 text-toxic-neon bg-toxic-neon/5 hover:border-toxic-neon hover:shadow-[0_0_12px_rgba(57,255,20,0.3)] transition-all duration-300 relative flex items-center gap-2 select-none"
          >
            <ShoppingBag size={15} />
            <span className="font-orbitron text-xs font-bold tracking-widest hidden sm:inline">[ CART ]</span>
            {cartCount > 0 && (
              <span className="w-5 h-5 bg-toxic-lime text-black rounded-full text-[10px] font-black font-mono flex items-center justify-center absolute -top-1.5 -right-1.5 shadow-[0_0_8px_#39FF14]">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Tailwind keyframes inline injection since config lacks custom animations outside custom styles */}
      <style>{`
        @keyframes infinite-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: infinite-scroll 45s linear infinite;
        }
      `}</style>
    </header>
  );
}
