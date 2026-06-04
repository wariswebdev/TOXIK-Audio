import React, { useState, useEffect } from 'react';
import { X, Trash2, ShieldAlert, Cpu, Terminal, ArrowRight, CornerDownRight, CheckCircle } from 'lucide-react';
import { CartItem } from '../types';
import { audio } from '../lib/audio';
import { motion, AnimatePresence } from 'motion/react';

interface CartSidebarProps {
  cartItems: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onRemoveItem: (id: string) => void;
  onUpdateQuantity: (id: string, qty: number) => void;
  onClearCart: () => void;
}

export default function CartSidebar({
  cartItems,
  isOpen,
  onClose,
  onRemoveItem,
  onUpdateQuantity,
  onClearCart,
}: CartSidebarProps) {
  const [checkoutStep, setCheckoutStep] = useState<'review' | 'processing' | 'confirmed'>('review');
  const [terminalLines, setTerminalLines] = useState<string[]>([]);
  const [fakeTrackingId, setFakeTrackingId] = useState('');

  const calculateTotal = () => {
    return cartItems.reduce((acc, item) => acc + item.basePrice * item.quantity, 0);
  };

  const handleCheckoutTrigger = () => {
    if (cartItems.length === 0) return;
    
    audio.playClick();
    setCheckoutStep('processing');
    setTerminalLines([]);
    
    // Generate gamified order key hash
    const randomHash = "TX-" + Math.floor(100000 + Math.random() * 900000).toString(16).toUpperCase() + "-X2";
    setFakeTrackingId(randomHash);

    // Sequence for rendering rapid typewriter retro lines
    const logPool = [
      "ESTABLISH ENCRYPTED PIPELINE TUNNEL...",
      "TUNNEL ACQUIRED // IP: 127.0.0.98",
      "PROCESSING SECURE FACTION TRANSACTION...",
      "SYNCING COGNITIVE PAY QUANTUM TOKENS...",
      "SECURE ENCRYPTION PROTOCOLS CERTIFIED (RSA-4096)...",
      `ALLOCATING CARGO UNIT ID: ${randomHash}`,
      "DEPLOYING ROBOTIC COURIER DRONE MODULES...",
      "TRANSACTION STATUS: SUCCESSFUL",
      "ORDER CONFIRMED. WELCOME TO THE UNDERGROUND."
    ];

    logPool.forEach((line, index) => {
      setTimeout(() => {
        setTerminalLines(prev => [...prev, line]);
        audio.playHoverClick();
        
        // At final line
        if (index === logPool.length - 1) {
          setTimeout(() => {
            setCheckoutStep('confirmed');
            audio.triggerBassDrop(); // celebratory seismic blast!
          }, 800);
        }
      }, (index + 1) * 600);
    });
  };

  const handleResetOrder = () => {
    audio.playClick();
    onClearCart();
    setCheckoutStep('review');
    setTerminalLines([]);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* BLACKOUT BACKDROP */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-45 backdrop-blur-sm"
          />

          {/* SIDEBAR PANEL */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full sm:w-[450px] bg-[#030303] border-l border-toxic-neon/25 z-50 flex flex-col justify-between"
            id="cart-sidebar-panel"
          >
            {/* TERMINAL SENSITIVE TOP HEADER */}
            <div className="p-4 border-b border-stone-900 bg-stone-950 flex justify-between items-center select-none font-mono">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-toxic-neon animate-pulse" />
                <span className="font-orbitron font-extrabold text-xs text-white uppercase tracking-widest">
                  {checkoutStep === 'review' ? 'INVENTORY SLOTS' : 'CLI TRANSACTION INTERFACE'}
                </span>
              </div>
              <button
                id="close-cart-sidebar"
                onClick={() => {
                  audio.playClick();
                  onClose();
                }}
                className="w-8 h-8 flex items-center justify-center text-stone-500 hover:text-white border border-transparent hover:border-stone-800 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* CORE DISPLAY (Reviews items, shows typewriter, or gives validation confirmation) */}
            <div className="flex-1 overflow-y-auto p-5">
              
              {/* COGNITIVE STEP 1: REVIEW THE CART ITEMS */}
              {checkoutStep === 'review' && (
                <div className="space-y-4">
                  {cartItems.length === 0 ? (
                    <div className="h-[300px] flex flex-col items-center justify-center text-center font-mono select-none">
                      <Cpu size={32} className="text-stone-800 animate-spin duration-10000 mb-3" />
                      <span className="text-stone-500 text-xs uppercase tracking-wider">ALL INVENTORY BASKETS IS EMPTY</span>
                      <button
                        onClick={onClose}
                        className="mt-6 px-4 py-2 border border-toxic-neon/35 text-toxic-neon font-orbitron text-[10px] font-bold tracking-widest uppercase hover:bg-toxic-neon hover:text-black duration-300"
                      >
                        [ FIND CHASSIS OUTPOST ]
                      </button>
                    </div>
                  ) : (
                    cartItems.map((item) => (
                      <div 
                        key={item.id}
                        className="border border-stone-900 bg-charcoal-card p-4 flex flex-col gap-3 relative overflow-hidden group hover:border-[#39FF14]/25 transition-colors duration-300 font-mono"
                      >
                        {/* Upper Header and Trash */}
                        <div className="flex justify-between items-start">
                          <div>
                            <span className="text-[14px] font-bold font-orbitron text-white uppercase leading-none block">
                              {item.name}
                            </span>
                            <span className="text-[9px] text-stone-500 uppercase mt-0.5 block tracking-normal">
                              SERIES RX COGNITIVE MODULE
                            </span>
                          </div>
                          <button
                            onClick={() => {
                              audio.playClick();
                              onRemoveItem(item.id);
                            }}
                            className="text-stone-600 hover:text-red-500 p-1.5 border border-transparent hover:border-stone-900 duration-300 transition-colors"
                            title="Purge custom chassis"
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>

                        {/* List Customisation variables engineered in ModBench */}
                        <div className="border border-stone-950 p-2.5 bg-black text-[9px] text-stone-400 space-y-1 rounded-sm select-none">
                          <div className="flex items-center gap-1">
                            <CornerDownRight size={10} className="text-toxic-neon" />
                            <span>DIODE SPECS: </span>
                            <span className="text-white uppercase font-bold" style={{ color: item.customization.ledColorCode }}>
                              {item.customization.ledColorName}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <CornerDownRight size={10} className="text-toxic-neon" />
                            <span>GLOW FREQUENCY: </span>
                            <span className="text-white uppercase font-bold">
                              {item.customization.glowMode === 'pulse' ? 'MUSIC PULSE' : 'STEADY BIODE'}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <CornerDownRight size={10} className="text-toxic-neon" />
                            <span>ANC OVERRIDE: </span>
                            <span className="text-toxic-lime font-bold">-{item.customization.filterLevel}% COGNITIVE VOID</span>
                          </div>
                        </div>

                        {/* QUANTITY AND PRICE FOOTERS */}
                        <div className="flex justify-between items-center text-[10px] border-t border-stone-950 pt-2.5 mt-1 select-none">
                          <div className="flex items-center border border-stone-850 bg-black h-7">
                            <button
                              onClick={() => {
                                audio.playClick();
                                onUpdateQuantity(item.id, Math.max(1, item.quantity - 1));
                              }}
                              className="w-7 h-full hover:bg-stone-900 text-stone-500 hover:text-white transition-colors text-center"
                            >
                              -
                            </button>
                            <span className="w-8 text-center text-white font-bold font-mono">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => {
                                audio.playClick();
                                onUpdateQuantity(item.id, item.quantity + 1);
                              }}
                              className="w-7 h-full hover:bg-stone-900 text-stone-500 hover:text-white transition-colors"
                            >
                              +
                            </button>
                          </div>
                          <span className="text-toxic-neon font-bold text-sm tracking-tighter">
                            ${item.basePrice * item.quantity}
                          </span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              )}

              {/* COGNITIVE STEP 2: RENDER TYPEWRITING GREEN SYSTEM LOGS */}
              {checkoutStep === 'processing' && (
                <div className="h-full bg-black border border-stone-900 p-4 font-mono text-[10.5px] leading-relaxed text-toxic-neon space-y-2.5 overflow-hidden">
                  <div className="flex items-center gap-2 text-white border-b border-stone-900 pb-2">
                    <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
                    <span className="font-bold tracking-widest uppercase text-[9px]">ENCRYPTED TRANSACTION CHANNEL LIVE</span>
                  </div>
                  <div className="space-y-1.5 h-[340px] overflow-y-auto font-mono text-toxic-neon">
                    {terminalLines.map((line, idx) => (
                      <p key={idx} className="tracking-tight font-mono">
                        &gt; {line}
                      </p>
                    ))}
                    <div className="inline-block w-2 h-4 bg-toxic-neon animate-pulse"></div>
                  </div>
                </div>
              )}

              {/* COGNITIVE STEP 3: TRANSACTION SUCCESS & COURIER ORDER */}
              {checkoutStep === 'confirmed' && (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 font-mono select-none">
                  <CheckCircle size={45} className="text-toxic-lime animate-pulse mb-4 drop-shadow-[0_0_12px_#CCFF00]" />
                  <span className="text-white font-orbitron font-extrabold text-lg uppercase tracking-wider block">
                    WELCOME TO THE UNDERGROUND
                  </span>
                  <span className="text-stone-400 text-xs mt-3 uppercase tracking-wide block leading-relaxed max-w-xs">
                    Transaction encrypted and authorized recursively! Secure package distribution is routing.
                  </span>

                  <div className="mt-6 border border-dashed border-toxic-lime/30 bg-black/90 p-4 w-full text-left rounded-md space-y-1.5">
                    <div className="flex justify-between items-center text-[9px] border-b border-stone-900 pb-1">
                      <span className="text-stone-500 uppercase">DEPOT CODE:</span>
                      <span className="text-toxic-lime font-bold">{fakeTrackingId}</span>
                    </div>
                    <div className="flex justify-between items-center text-[9px] border-b border-stone-900 pb-1">
                      <span className="text-stone-500 uppercase">CORE LOADED:</span>
                      <span className="text-white font-bold">TOXIK VENOM v4.19</span>
                    </div>
                    <div className="flex justify-between items-center text-[9px]">
                      <span className="text-stone-500 uppercase">STATUS:</span>
                      <span className="text-toxic-neon font-black animate-pulse">DISPATCHING</span>
                    </div>
                  </div>

                  <button
                    id="exit-cli-btn"
                    onClick={handleResetOrder}
                    className="mt-8 w-full py-3 border border-toxic-lime/40 text-toxic-lime hover:bg-toxic-lime hover:text-black font-orbitron font-extrabold text-xs tracking-widest uppercase transition-all duration-300 cursor-pointer"
                  >
                    [ DISCONNECT TERMINAL SHELL ]
                  </button>
                </div>
              )}

            </div>

            {/* LOWER CART ACTIONS & PRICING TOTALS */}
            {checkoutStep === 'review' && cartItems.length > 0 && (
              <div className="p-5 border-t border-stone-900 bg-black/95 select-none font-mono">
                <div className="flex justify-between items-center mb-5 text-sm font-semibold text-stone-400">
                  <span className="uppercase tracking-widest text-[10px]">TOTAL DAMAGE WEIGHT:</span>
                  <span className="font-orbitron font-black text-xl text-toxic-neon tracking-tighter glow-text">
                    ${calculateTotal()}
                  </span>
                </div>

                <button
                  id="checkout-buy-btn"
                  onClick={handleCheckoutTrigger}
                  className="w-full py-4 text-center font-orbitron font-black text-xs uppercase tracking-widest bg-[#39FF14] text-black shadow-[0_0_15px_rgba(57,255,20,0.3)] hover:shadow-[0_0_30px_#39FF14] transition-all duration-500 cursor-pointer hover:scale-[1.015] active:scale-95 flex items-center justify-center gap-2 group relative overflow-hidden"
                >
                  <span className="absolute inset-0 w-3 bg-[#CCFF00] -skew-x-12 translate-x-[-40px] group-hover:translate-x-[480px] transition-transform duration-1000"></span>
                  <span>[ INITIATE DOWNLOAD / BUY NOW ]</span>
                  <ArrowRight size={14} className="stroke-[3] group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            )}

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
