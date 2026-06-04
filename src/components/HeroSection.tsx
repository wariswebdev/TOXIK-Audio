import React, { useState, useEffect } from 'react';
import { Terminal, Cpu, Target, ArrowDown, Activity } from 'lucide-react';
import { motion } from 'motion/react';
import { audio } from '../lib/audio';

interface HeroSectionProps {
  onInteract: () => void;
  isAudioMuted: boolean;
  onExploreLab: () => void;
  onScrollToSpecs: () => void;
}

export default function HeroSection({
  onInteract,
  isAudioMuted,
  onExploreLab,
  onScrollToSpecs,
}: HeroSectionProps) {
  const [glitchActive, setGlitchActive] = useState(true);
  const [hudMessage, setHudMessage] = useState('CALIBRATING SENSORS');

  // Turn off initial intense glitch after 1.8 seconds, then trigger subtle periodic flickering
  useEffect(() => {
    const timer = setTimeout(() => {
      setGlitchActive(false);
      setHudMessage('TARGET LOCK ACQUIRED // TOXIK VENOM-X READY');
    }, 1800);

    const interval = setInterval(() => {
      setGlitchActive(true);
      setTimeout(() => setGlitchActive(false), 200);
    }, 8000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  const handleMutedOverlayClick = () => {
    onInteract();
    audio.playClick();
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col justify-center items-center overflow-hidden pt-20 px-4 md:px-8 cyber-grid">
      {/* BACKGROUND AMBIENT GRADIENT SHADOW */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-toxic-neon/5 rounded-full blur-[120px] pointer-events-none animate-pulse duration-10000"></div>

      {/* SECURE TERMINAL ESTABLISH OVERLAY BUTTON (If muted, prompt user to enable audio link cleanly in theme) */}
      {isAudioMuted && (
        <div className="absolute top-24 left-1/2 -translate-x-1/2 z-20 w-auto max-w-sm px-4 py-2 bg-black/80 border border-toxic-neon/40 text-[10px] uppercase font-mono tracking-widest text-[#39FF14] flex items-center gap-3 backdrop-blur-md glow-border shadow-[0_4px_30px_rgba(0,0,0,0.8)]">
          <Activity size={14} className="text-toxic-neon animate-pulse" />
          <span>AUDIO DAMPERS INSTALLED.</span>
          <button 
            id="initial-sys-link"
            onClick={handleMutedOverlayClick}
            className="px-2 py-0.5 border border-toxic-neon bg-toxic-neon text-black font-bold text-[9px] hover:bg-white hover:border-white transition-colors cursor-pointer select-none"
          >
            ESTABLISH SONIC LINK
          </button>
        </div>
      )}

      {/* CORE HERO WRAPPER */}
      <div className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* LEFT HUD COGNITIVE DATA */}
        <div className="lg:col-span-4 flex flex-col gap-6 order-2 lg:order-1 select-none">
          <div className="border border-toxic-neon/15 bg-black/80 p-5 font-mono text-[11px] leading-relaxed relative overflow-hidden">
            {/* Corner Bracket decorations */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-toxic-neon"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-toxic-neon"></div>
            
            <div className="flex items-center gap-2 mb-3 border-b border-toxic-neon/10 pb-2 text-white">
              <Terminal size={14} className="text-toxic-neon" />
              <span className="font-bold tracking-widest text-xs font-orbitron text-toxic-neon">
                FACTION SHOP
              </span>
            </div>
            
            <p className="text-stone-300 md:text-stone-400">
              LOGGED IN // GUEST_USER_AUTHENTICATED
            </p>
            <p className="text-stone-500 mt-1">
              PROVENANCE: TOXIK LABS UNDERGROUND R&D // WEAPONIZED AUDIO MODULE
            </p>
            
            <div className="mt-4 flex flex-col gap-1 text-[10px]">
              <div className="flex justify-between border-b border-stone-900 pb-1">
                <span className="text-stone-500">HEADSET :</span>
                <span className="text-toxic-lime">TOXIK Venom-X</span>
              </div>
              <div className="flex justify-between border-b border-stone-900 pb-1">
                <span className="text-stone-500">CHASSIS :</span>
                <span className="text-toxic-neon">OBSIDIAN CARBIDE [STEALTH]</span>
              </div>
              <div className="flex justify-between">
                <span className="text-stone-500">RESONATOR :</span>
                <span className="text-white">BIO-HAZARD COGNITIVE ANC</span>
              </div>
            </div>
          </div>

          <div className="text-left">
            <h1 className={`font-orbitron font-black text-4xl sm:text-5xl md:text-6xl tracking-tighter text-white uppercase leading-none ${glitchActive ? 'glitch-active' : ''}`}>
              VENOM-X
            </h1>
            <p className="font-rajdhani text-lg sm:text-xl font-semibold tracking-widest text-toxic-neon mt-2 uppercase">
              // Weaponized Audio System
            </p>
            <p className="text-stone-400 text-xs mt-3 max-w-sm leading-relaxed font-sans">
              Forged in the shadow-grids of Neo-Tokyo. High-frequency neuro-synced drivers, active toxic-waste grade liquid cooling layer, and cognitive void active sound dampeners.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 mt-4">
            <button
              id="hero-buy-btn"
              onClick={onExploreLab}
              className="px-6 py-3 border border-toxic-neon bg-toxic-neon/10 text-toxic-neon font-orbitron text-xs font-black tracking-widest uppercase hover:bg-toxic-neon hover:text-black transition-all duration-300 select-none cursor-pointer glow-border shadow-[0_0_15px_rgba(57,255,20,0.15)]"
            >
              [ ENTER LAB / CUSTOMIZE ]
            </button>
            <button
              id="hero-specs-btn"
              onClick={onScrollToSpecs}
              className="px-6 py-3 border border-stone-800 bg-transparent text-stone-300 font-orbitron text-xs font-semibold tracking-widest uppercase hover:border-toxic-neon/30 hover:text-white transition-all duration-300 select-none cursor-pointer"
            >
              [ VIEW TECH SCHEMATICS ]
            </button>
          </div>
        </div>

        {/* CENTER MASSIVE 3D RENDER WRAPPER */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center order-1 lg:order-2 py-8 relative">
          
          {/* Target Scoping HUD graphics background behind headphone */}
          <div className="absolute w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] border border-toxic-neon/10 rounded-full flex items-center justify-center pointer-events-none animate-spin duration-30000">
            <div className="absolute w-[220px] h-[220px] sm:w-[280px] sm:h-[280px] border border-dashed border-toxic-neon/15 rounded-full"></div>
            <div className="absolute top-0 bottom-0 left-1/2 w-px bg-toxic-neon/5"></div>
            <div className="absolute left-0 right-0 top-1/2 h-px bg-toxic-neon/5"></div>
            <Target className="absolute text-toxic-neon/20 animate-pulse" size={48} />
          </div>

          {/* SLOW ROTATING HIGH FIDELITY RENDER */}
          <div className="relative w-[300px] h-[300px] sm:w-[400px] sm:h-[400px] flex items-center justify-center select-none">
            {/* Ambient pulsed green neon outer shadow */}
            <div className="absolute inset-0 bg-toxic-neon/5 filter blur-[60px] rounded-full animate-pulse-slow"></div>

            <motion.div
              animate={{
                rotateY: [0, 360],
                y: [0, -8, 0],
              }}
              transition={{
                rotateY: {
                  repeat: Infinity,
                  duration: 25,
                  ease: "linear",
                },
                y: {
                  repeat: Infinity,
                  duration: 5,
                  ease: "easeInOut",
                }
              }}
              className="relative w-full h-full flex items-center justify-center cursor-crosshair transform-gpu"
              style={{ transformStyle: 'preserve-3d', perspective: 1000 }}
            >
              {/* Actual Generated Image Embed */}
              <img
                src="/src/assets/images/venom_x_headset_1780567307734.png"
                alt="TOXIK Venom-X 3D Render"
                className={`max-w-[85%] max-h-[85%] object-contain select-none pointer-events-none transition-all duration-700 filter drop-shadow-[0_0_20px_#39FF14] ${
                  glitchActive ? 'hue-rotate-60 brightness-150 scale-105' : ''
                }`}
                referrerPolicy="no-referrer"
              />
              
              {/* Virtual Glowing LED hotspot overlays synced with radioactive hum */}
              <div className="absolute w-2 h-2 rounded-full bg-toxic-neon shadow-[0_0_12px_#39FF14] animate-ping pointer-events-none" style={{ top: '60%', left: '32%' }}></div>
              <div className="absolute w-2 h-2 rounded-full bg-toxic-neon shadow-[0_0_12px_#39FF14] animate-ping pointer-events-none z-10" style={{ top: '56%', right: '32%' }}></div>
            </motion.div>
          </div>

          {/* HUD Target Alignment Data */}
          <div className="mt-4 font-mono text-[9px] tracking-[0.2em] text-[#39FF14]/70 select-none flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 bg-toxic-neon rounded-full animate-ping"></span>
            <span>{hudMessage}</span>
          </div>
        </div>

        {/* RIGHT HUD DIAGNOSTICS & TELEMETRY */}
        <div className="lg:col-span-3 flex flex-col gap-6 order-3 select-none">
          <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 font-mono">
            
            {/* SPECS TIER */}
            <div className="border border-stone-900 bg-black/60 p-4">
              <span className="text-[9px] text-stone-500 uppercase block tracking-wider">AUDIO RANGE</span>
              <span className="text-white text-base font-orbitron font-bold">4Hz - 48kHz</span>
              <div className="w-full bg-stone-950 h-1 mt-2 overflow-hidden">
                <div className="bg-toxic-neon h-full w-[85%] shadow-[0_0_4px_#39FF14]"></div>
              </div>
            </div>

            {/* BATTERY CHIP */}
            <div className="border border-stone-900 bg-black/60 p-4">
              <span className="text-[9px] text-stone-500 uppercase block tracking-wider">ANC SHIELDING</span>
              <span className="text-toxic-lime text-base font-orbitron font-bold">-48 dB VOID</span>
              <div className="w-full bg-stone-950 h-1 mt-2 overflow-hidden">
                <div className="bg-toxic-lime h-full w-[95%] shadow-[0_0_4px_#CCFF00]"></div>
              </div>
            </div>

            {/* WEIGHT CAP */}
            <div className="border border-stone-900 bg-black/60 p-4">
              <span className="text-[9px] text-stone-500 uppercase block tracking-wider">FIRMWARE TETHER</span>
              <span className="text-white text-md font-bold text-xs uppercase text-toxic-neon tracking-normal block">V4.19 STABLE</span>
              <span className="text-[8px] text-stone-500 mt-1 block font-mono">ENCRYPTED SHAPE KEY</span>
            </div>

            {/* IMPEDANCE */}
            <div className="border border-stone-900 bg-black/60 p-4">
              <span className="text-[9px] text-stone-500 uppercase block tracking-wider">CORES SYNCED</span>
              <div className="flex gap-1.5 mt-1">
                <span className="w-2.5 h-2.5 bg-toxic-neon box-glow rounded-sm"></span>
                <span className="w-2.5 h-2.5 bg-toxic-neon box-glow rounded-sm"></span>
                <span className="w-2.5 h-2.5 bg-toxic-neon box-glow rounded-sm"></span>
                <span className="w-2.5 h-2.5 bg-stone-800 rounded-sm"></span>
              </div>
              <span className="text-[8px] text-stone-500 block mt-2">DURABILITY COMPLIANT</span>
            </div>

          </div>
        </div>

      </div>

      {/* FOOTER SCROLL DOWN HINT */}
      <div 
        onClick={onScrollToSpecs}
        className="mt-12 mb-6 flex flex-col items-center gap-1.5 cursor-pointer text-[#39FF14]/60 hover:text-toxic-neon transition-colors duration-300 select-none animate-bounce"
        id="scroll-anchor"
      >
        <span className="text-[9px] tracking-[0.4em] uppercase font-mono">SCROLL TO ANALYZE TECH SPECS</span>
        <ArrowDown size={14} />
      </div>

      <style>{`
        .animate-pulse-slow {
          animation: pulse 6s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
      `}</style>
    </section>
  );
}
