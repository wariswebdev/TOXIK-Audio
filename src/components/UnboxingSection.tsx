import React, { useState, useRef, useEffect } from 'react';
import { ShieldAlert, ArrowDown, Lock, Unlock, Eye, HelpCircle } from 'lucide-react';
import { audio } from '../lib/audio';
import { motion, useScroll, useTransform } from 'motion/react';

export default function UnboxingSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [unboxedStep, setUnboxedStep] = useState(0); // 0 = Sealed, 1 = Ripped/Opening, 2 = Fully Revealed
  const [ripOffset, setRipOffset] = useState(0); // Progress of ripping: 0 to 100
  const [isHovered, setIsHovered] = useState(false);

  // Hook into viewport scroll to animate the unboxing naturally as the container comes into view!
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Calculate rip state and lid expansion automatically based on scroll
  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      // Focus on the middle of the scroll (e.g. 0.35 to 0.65 range)
      if (latest > 0.35 && latest <= 0.5) {
        const factor = (latest - 0.35) / 0.15; // 0 to 1
        setRipOffset(Math.min(100, Math.round(factor * 100)));
        setUnboxedStep(1);
      } else if (latest > 0.5) {
        setRipOffset(100);
        setUnboxedStep(2);
      } else {
        setRipOffset(0);
        setUnboxedStep(0);
      }
    });
  }, [scrollYProgress]);

  const handleManualRipTrigger = () => {
    // Allows full click-to-trigger testing in case the browser iframe limits standard scroll event tracking!
    audio.playClick();
    if (unboxedStep === 0) {
      setUnboxedStep(1);
      audio.playHoverClick();
      let p = 0;
      const interval = setInterval(() => {
        p += 10;
        setRipOffset(p);
        if (p >= 100) {
          clearInterval(interval);
          setUnboxedStep(2);
          audio.triggerBassDrop(); // heavy sonic blast upon full reveal
        }
      }, 80);
    } else {
      // Reset
      setUnboxedStep(0);
      setRipOffset(0);
    }
  };

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[110vh] py-24 px-4 sm:px-6 lg:px-8 bg-black/95 border-t border-stone-900 cyber-grid flex flex-col items-center justify-center select-none"
    >
      {/* GLOWING AMBIENT DECORATION BACKGROUND */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-toxic-lime/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-4xl w-full text-center mb-10">
        <span className="text-[10px] text-toxic-neon font-mono tracking-[0.3em] font-bold uppercase block">// CARGO_DELIVERY_DEPLOYMENT</span>
        <h2 className="font-orbitron font-extrabold text-3xl text-white mt-1 uppercase">
          THE SECURE COURIER
        </h2>
        <p className="text-stone-400 text-xs mt-1.5 font-mono max-w-md mx-auto leading-relaxed">
          Scroll down naturally or click below to break the digital tamper tape layers on our heavy hazardous logistics carrier.
        </p>
      </div>

      {/* CORE WRAPPER SCROLL UNBOX CONTAINER */}
      <div 
        id="unboxing-stage"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="w-full max-w-lg h-[400px] border border-stone-800 bg-[#040404] flex items-center justify-center relative p-6 cursor-pointer group"
        onClick={handleManualRipTrigger}
        title="Click container to initiate bypass override"
      >
        {/* Aesthetic terminal details */}
        <div className="absolute top-1 right-2 text-[7px] font-mono text-stone-600 block uppercase">
          CARRIER_DEPOT: COLD_VAULT_7
        </div>

        {/* HUD override helper overlay if not opened yet */}
        {unboxedStep === 0 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/85 border border-[#39FF14]/40 px-3 py-1 text-[8px] font-mono text-toxic-neon tracking-widest uppercase z-20 flex items-center gap-2 animate-pulse glow-border">
            <Lock size={10} />
            <span>CLICK BAG TO BYPASS CRYPTO-SEAL</span>
          </div>
        )}

        {unboxedStep === 2 && (
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/85 border border-toxic-lime/40 px-3 py-1 text-[8px] font-mono text-toxic-lime tracking-widest uppercase z-20 flex items-center gap-2 glow-border animate-bounce">
            <Unlock size={10} />
            <span>UNBOX COMPLETED // TOXIK CORE REVEALED</span>
          </div>
        )}

        {/* CONTAINER BLUEPRINT VISUAL LIDS */}
        <div className="relative w-72 h-72 flex items-center justify-center overflow-hidden">
          
          {/* THE INNER REVEALED ELEMENT: SLEEK CAPSULE CARRYING CASE */}
          <motion.div 
            animate={unboxedStep === 2 ? {
              scale: [0.85, 1],
              opacity: [0, 1],
              filter: ['drop-shadow(0 0 5px #CCFF00)', 'drop-shadow(0 0 25px #CCFF00)']
            } : {
              scale: 0.75,
              opacity: 0
            }}
            transition={{ duration: 0.8 }}
            className="absolute w-52 h-44 bg-gradient-to-b from-stone-900 to-stone-950 border border-toxic-lime/30 rounded-3xl p-6 flex flex-col items-center justify-center z-10"
          >
            {/* Visual Capsule design lines */}
            <div className="w-16 h-1 w-full bg-toxic-lime/50 rounded-full mb-3 shadow-[0_0_8px_#CCFF00]"></div>
            <div className="relative w-28 h-20 bg-black/60 border border-stone-800 rounded-lg flex flex-col items-center justify-center font-mono">
              <span className="text-[10px] text-white font-bold tracking-widest uppercase font-orbitron">VENOM CASE</span>
              <span className="text-[7px] text-stone-500 mt-1 uppercase">CAPSULE CORE v2.4</span>
              <div className="w-2.5 h-2.5 rounded-full bg-toxic-lime mt-2 animate-ping"></div>
            </div>
            <span className="text-[8px] text-stone-400 font-mono tracking-widest block mt-3 uppercase">STEALTH ARCHIVE POUCH</span>
          </motion.div>

          {/* LEFT SLIDING CONTAINER LID */}
          <motion.div
            style={{ x: unboxedStep === 2 ? -130 : unboxedStep === 1 ? -ripOffset * 0.8 : 0 }}
            transition={{ type: 'spring', damping: 15 }}
            className="absolute top-0 bottom-0 left-0 w-1/2 bg-stone-900 border-r border-dashed border-toxic-neon/20 z-15 flex flex-col justify-between p-4"
          >
            <div className="border-t-2 border-l-2 border-toxic-neon w-4 h-4"></div>
            <div className="font-mono text-[10px] text-stone-500 select-none">
              <span className="text-white font-bold block text-sm">VAULT</span>
              <span>CARRIER</span>
            </div>
            <div className="border-b-2 border-l-2 border-toxic-neon w-4 h-4"></div>
          </motion.div>

          {/* RIGHT SLIDING CONTAINER LID */}
          <motion.div
            style={{ x: unboxedStep === 2 ? 130 : unboxedStep === 1 ? ripOffset * 0.8 : 0 }}
            transition={{ type: 'spring', damping: 15 }}
            className="absolute top-0 bottom-0 right-0 w-1/2 bg-stone-900 border-l border-dashed border-toxic-neon/20 z-15 flex flex-col justify-between p-4 items-end"
          >
            <div className="border-t-2 border-r-2 border-toxic-neon w-4 h-4"></div>
            <div className="font-mono text-right text-[10px] text-stone-500 select-none">
              <span className="text-white font-bold block text-sm font-orbitron">01A</span>
              <span>TOX_X</span>
            </div>
            <div className="border-b-2 border-r-2 border-toxic-neon w-4 h-4"></div>
          </motion.div>

          {/* THE NEON GREEN SECURITY GLO-TAPE (Rips down the middle) */}
          {unboxedStep !== 2 && (
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-6 bg-toxic-neon z-20 flex flex-col justify-between py-4 shadow-[0_0_15px_#39FF14] border-l border-r border-black/30">
              
              {/* Broken static display logic */}
              {unboxedStep === 1 ? (
                <div className="absolute inset-0 bg-red-500 flex flex-col items-center justify-around font-mono text-[7px] text-white font-black">
                  <span>TAP_X</span>
                  <span>TAP_X</span>
                  <span>TAP_X</span>
                </div>
              ) : (
                <>
                  <div className="w-full text-center text-black font-black font-mono text-[8px] tracking-widest [writing-mode:vertical-lr] uppercase">
                    WARNING SEED SEAL: TOXIK CORE RECOIL
                  </div>
                  <div className="w-4 h-4 self-center border-t border-b border-black flex items-center justify-center">
                    <span className="w-1.5 h-1.5 bg-black rounded-full animate-pulse"></span>
                  </div>
                  <div className="w-full text-center text-black font-black font-mono text-[8px] tracking-widest [writing-mode:vertical-lr] uppercase">
                    TAMPER VERIFICATION TETHERED
                  </div>
                </>
              )}

            </div>
          )}

        </div>

      </div>

      {/* NATURAL MANUAL BYPASS CONTROLLER FOR EASY NAVIGATION */}
      <div className="mt-8">
        <button
          id="manual-unbox-trigger"
          onClick={handleManualRipTrigger}
          className="px-6 py-2.5 border border-toxic-neon bg-toxic-neon/10 hover:bg-toxic-neon hover:text-black text-toxic-neon font-orbitron font-extrabold text-[10px] tracking-widest uppercase transition-all duration-300 cursor-pointer"
        >
          {unboxedStep === 2 ? '[ ATTACH VAULT SECURE SEALS ]' : '[ FORCE BYPASS CRYPTO-SEAL ]'}
        </button>
      </div>

    </section>
  );
}
