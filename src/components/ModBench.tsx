import React, { useState, useEffect } from 'react';
import { Target, Shuffle, Cpu, Plus, Sliders, Play, Zap, RefreshCw } from 'lucide-react';
import { LEDProfile, CustomizerState } from '../types';
import { audio } from '../lib/audio';
import { motion } from 'motion/react';

interface ModBenchProps {
  customizer: CustomizerState;
  setCustomizer: React.Dispatch<React.SetStateAction<CustomizerState>>;
  onAddCustomToCart: (customState: CustomizerState) => void;
  isAudioMuted: boolean;
  setIsAudioMuted: (muted: boolean) => void;
}

const LED_PROFILES: LEDProfile[] = [
  { id: 'neon-green', name: 'Radioactive Green', color: '#39FF14', lightClass: 'bg-[#39FF14]', glowClass: 'shadow-[0_0_20px_#39FF14]' },
  { id: 'acid-lime', name: 'Acid Core Yellow', color: '#CCFF00', lightClass: 'bg-[#CCFF00]', glowClass: 'shadow-[0_0_20px_#CCFF00]' },
  { id: 'hazard-violet', name: 'Hazard Violet', color: '#DF00FF', lightClass: 'bg-[#DF00FF]', glowClass: 'shadow-[0_0_20px_#DF00FF]' },
  { id: 'fusion-teal', name: 'Fusion Overload Teal', color: '#00F5FF', lightClass: 'bg-[#00F5FF]', glowClass: 'shadow-[0_0_20px_#00F5FF]' },
];

export default function ModBench({
  customizer,
  setCustomizer,
  onAddCustomToCart,
  isAudioMuted,
  setIsAudioMuted,
}: ModBenchProps) {
  const [isLeverFlipped, setIsLeverFlipped] = useState(false);
  const [localGlitch, setLocalGlitch] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  // Synchronize audio on glowMode modification
  const handleGlowModeChange = (mode: 'steady' | 'pulse') => {
    setCustomizer(prev => ({ ...prev, glowMode: mode }));
    audio.setHumModulation(mode === 'steady' ? 'glow' : 'pulse');
    audio.playClick();
  };

  const handleColorChange = (profile: LEDProfile) => {
    setCustomizer(prev => ({ ...prev, activeLedProfile: profile }));
    audio.playClick();
  };

  const handleLeverFlip = () => {
    if (isAudioMuted) {
      setIsAudioMuted(false);
      audio.setMute(false);
    }

    setIsLeverFlipped(true);
    setLocalGlitch(true);
    
    // Trigger the real-time synthesized bass drop
    audio.triggerBassDrop();

    // End lever animation after 500ms
    setTimeout(() => {
      setIsLeverFlipped(false);
    }, 600);

    // End visual screen glitch after 1.5s
    setTimeout(() => {
      setLocalGlitch(false);
    }, 1500);
  };

  const handleAddToCart = () => {
    onAddCustomToCart(customizer);
    audio.playClick();
    setSuccessMsg('CUSTOM MODIFIED CHASSIS ADDED TO INVENTORY BAG');
    setTimeout(() => {
      setSuccessMsg('');
    }, 4000);
  };

  return (
    <section className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 cyber-grid flex flex-col items-center justify-center">
      
      {/* FULLSCREEN ACID DROP GLITCH OVERLAY (Controlled aesthetic simulation of massive power boost) */}
      {localGlitch && (
        <div className="absolute inset-0 bg-toxic-neon/10 backdrop-invert pointer-events-none z-30 flex items-center justify-center animate-pulse">
          <div className="text-white font-orbitron font-black text-6xl tracking-widest text-center uppercase skew-x-12 select-none">
            ⚡ OVERDRIVE ACTIVE ⚡
            <div className="text-[12px] font-mono tracking-widest text-toxic-lime mt-3">
              SYNAPSE LINK COMPLETED // BASS RESPONSE CAP: MAX
            </div>
          </div>
        </div>
      )}

      {/* BENCH CONTAINER */}
      <div className="max-w-6xl w-full bg-black/90 border border-toxic-neon/20 p-6 md:p-10 relative relative-glow">
        {/* Aesthetic terminal top row */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-stone-950 border-b border-toxic-neon/15 px-4 flex items-center justify-between font-mono text-[9px] text-stone-500">
          <span>COGNITIVE BENCH TERMINAL // LEVEL: APEX_DEVELOPER</span>
          <div className="flex gap-2.5">
            <span className={customizer.glowMode === 'pulse' ? 'text-toxic-neon animate-pulse' : ''}>
              ● ACCENT POWER: {customizer.glowMode === 'pulse' ? 'OPTIMIZING' : 'STABLE'}
            </span>
            <span>//</span>
            <span className="text-stone-500">SYS_TEMP: 34°C</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch mt-6">
          
          {/* COLUMN 1: INTERACTIVE VIEWPORT (Headphones render + active ambient adjustments) */}
          <div 
            className="lg:col-span-7 border border-toxic-neon/10 bg-black flex flex-col justify-between p-6 relative overflow-hidden h-[380px] sm:h-[480px]"
            id="mod-bench-canvas"
          >
            {/* Outer coordinate reticles */}
            <div className="absolute top-2 left-2 text-[8px] font-mono text-stone-600">SYS_GRID_L_X</div>
            <div className="absolute top-2 right-2 text-[8px] font-mono text-stone-600">SYS_GRID_R_Y</div>
            
            <div className="absolute top-1/2 left-4 right-4 h-px border-t border-dashed border-toxic-neon/10 pointer-events-none"></div>
            <div className="absolute left-1/2 top-4 bottom-4 w-px border-l border-dashed border-toxic-neon/10 pointer-events-none"></div>

            {/* Sub label detailing configuration */}
            <div className="z-10 bg-black/80 border border-stone-900 px-3 py-1 text-[10px] font-mono text-stone-400 self-start">
              MOD_ID: <span className="text-toxic-neon font-bold">VENOM-X_CUSTOM_RX</span>
            </div>

            {/* HEADPHONE RENDER GRAPHICS with reactive glow mode dim/bright background elements */}
            <div className="w-full flex-1 flex flex-col items-center justify-center relative">
              {/* Reactive background lights which dim/brighten depending on Radioactive vs Pulsing glow settings */}
              <div 
                className={`absolute w-36 h-36 rounded-full blur-[70px] pointer-events-none transition-all duration-1000 ${
                  customizer.glowMode === 'pulse' 
                    ? 'bg-toxic-neon/25 scale-125 duration-300' 
                    : 'bg-toxic-neon/10 scale-100'
                }`}
                style={{ backgroundColor: `${customizer.activeLedProfile.color}25` }}
              ></div>

              <motion.div
                animate={customizer.glowMode === 'pulse' ? {
                  scale: [1, 1.015, 1],
                  filter: [
                    `drop-shadow(0 0 10px ${customizer.activeLedProfile.color})`,
                    `drop-shadow(0 0 35px ${customizer.activeLedProfile.color})`,
                    `drop-shadow(0 0 10px ${customizer.activeLedProfile.color})`
                  ]
                } : {
                  scale: 1,
                  filter: `drop-shadow(0 0 16px ${customizer.activeLedProfile.color})`
                }}
                transition={customizer.glowMode === 'pulse' ? {
                  repeat: Infinity,
                  duration: 1.2,
                  ease: "easeInOut"
                } : {}}
                className="relative w-64 h-64 sm:w-80 sm:h-80 flex items-center justify-center"
              >
                <img
                  src="/src/assets/images/venom_x_headset_1780567307734.png"
                  alt="Customized Venom-X Mod Render"
                  className="max-w-[85%] max-h-[85%] object-contain select-none pointer-events-none"
                  style={{
                    filter: `drop-shadow(0 0 15px ${customizer.activeLedProfile.color})`
                  }}
                  referrerPolicy="no-referrer"
                />

                {/* Hotspot node indicator drawing eyes directly to Acid Drop switch on earcup */}
                <div 
                  className="absolute cursor-pointer group pointer-events-auto"
                  style={{ top: '65%', left: '26%' }}
                  onClick={handleLeverFlip}
                  title="Virtual Acid Drop Switch"
                >
                  <span className="absolute -inset-2 rounded-full border border-toxic-neon/30 animate-ping"></span>
                  <div className="w-4.5 h-4.5 rounded-full bg-black border-2 border-toxic-neon flex items-center justify-center group-hover:bg-toxic-neon group-hover:scale-110 transition-transform duration-300">
                    <span className="w-1.5 h-1.5 bg-toxic-neon rounded-full group-hover:bg-black"></span>
                  </div>
                  {/* Floating callout bubble */}
                  <div className="absolute left-6 top-1/2 -translate-y-1/2 bg-black border border-toxic-neon px-2 py-1 text-[8px] font-mono text-toxic-neon hidden group-hover:block whitespace-nowrap shadow-[0_0_8px_#39FF14]">
                    FLIP ACID BASS LEVEL
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Bottom hud specifications label */}
            <div className="z-10 flex justify-between items-center text-[9px] font-mono text-stone-500 border-t border-stone-900 pt-3">
              <span className="uppercase">ROTATION: ACTIVE STAGE</span>
              <span className="text-white uppercase">HUE: {customizer.activeLedProfile.name}</span>
            </div>
          </div>

          {/* COLUMN 2: HARDWARE UPGRADE SHELF (Interactive controls panel) */}
          <div className="lg:col-span-5 flex flex-col justify-between bg-[#070707] border border-stone-900 p-6 select-none relative">
            <div className="flex flex-col gap-6">
              
              {/* SECTION HEADER */}
              <div>
                <span className="text-[10px] text-toxic-lime font-mono font-bold uppercase tracking-widest">// UPGRADE CHASSIS MODS</span>
                <h2 className="font-orbitron font-extrabold text-2xl text-white mt-1">THE MOD BENCH</h2>
                <p className="text-stone-400 text-xs mt-1 leading-relaxed">
                  Calibrate active filters and core systems output parameters securely.
                </p>
              </div>

              {/* CORE MOD 1: LED GLOW STYLE CHANGER */}
              <div className="border-t border-stone-900 pt-4">
                <span className="text-[9px] text-stone-500 uppercase font-mono tracking-wider block mb-2">
                  1. CHOOSE LED GLOW FREQUENCY
                </span>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    id="glow-steady-btn"
                    onClick={() => handleGlowModeChange('steady')}
                    className={`py-2 px-3 border font-orbitron text-[10px] font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-1.5 ${
                      customizer.glowMode === 'steady'
                        ? 'border-toxic-neon bg-toxic-neon/10 text-toxic-neon glow-border'
                        : 'border-stone-800 text-stone-500 hover:border-toxic-neon/40 hover:text-stone-300'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${customizer.glowMode === 'steady' ? 'bg-toxic-neon' : 'bg-stone-500'}`}></span>
                    Steady GLOW
                  </button>
                  <button
                    id="glow-pulse-btn"
                    onClick={() => handleGlowModeChange('pulse')}
                    className={`py-2 px-3 border font-orbitron text-[10px] font-bold tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-1.5 ${
                      customizer.glowMode === 'pulse'
                        ? 'border-toxic-neon bg-toxic-neon/10 text-toxic-neon glow-border'
                        : 'border-stone-800 text-stone-500 hover:border-toxic-neon/40 hover:text-stone-300'
                    }`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${customizer.glowMode === 'pulse' ? 'bg-toxic-neon animate-pulse' : 'bg-stone-500'}`}></span>
                    Pulse MODE
                  </button>
                </div>
              </div>

              {/* CORE MOD 2: LED CHASSIS COLORS */}
              <div className="border-t border-stone-900 pt-4">
                <span className="text-[9px] text-stone-500 uppercase font-mono tracking-wider block mb-2">
                  2. ACCESS DIODE HUE PROFILE
                </span>
                <div className="grid grid-cols-4 gap-2">
                  {LED_PROFILES.map((prof) => {
                    const isSelected = customizer.activeLedProfile.id === prof.id;
                    return (
                      <button
                        key={prof.id}
                        id={`hex-color-${prof.id}`}
                        onClick={() => handleColorChange(prof)}
                        className={`p-1 border transition-all duration-300 flex flex-col items-center gap-1.5 cursor-pointer ${
                          isSelected ? 'border-toxic-neon bg-toxic-neon/5' : 'border-stone-800 bg-transparent hover:border-stone-700'
                        }`}
                        title={prof.name}
                      >
                        <div className={`w-full h-4 ${prof.lightClass} ${prof.glowClass}`}></div>
                        <span className="text-[7px] text-stone-400 font-mono tracking-tighter truncate w-full text-center block uppercase">
                          {prof.id.replace('-', ' ')}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* CORE MOD 3: INTERACTIVE SWITCH HOTSPOT CALLOUT */}
              <div className="border-t border-stone-900 pt-4 bg-black/60 p-4 border border-stone-900">
                <div className="flex justify-between items-center">
                  <div>
                    <span className="text-[9px] text-toxic-lime uppercase font-mono tracking-widest block font-bold">
                      ⚡ 3. THE "ACID DROP" SWITCH
                    </span>
                    <span className="text-[10px] text-stone-400 mt-1 block">
                      Flip left earcup toggle to overload the bass wave synthetically.
                    </span>
                  </div>
                  
                  {/* Flip switch lever graphical component */}
                  <button
                    id="acid-drop-lever"
                    onClick={handleLeverFlip}
                    className={`w-12 h-12 rounded-sm border flex items-center justify-center transition-all duration-300 cursor-pointer ${
                      isLeverFlipped 
                        ? 'bg-toxic-neon border-toxic-neon shadow-[0_0_15px_#39FF14]' 
                        : 'bg-stone-950 border-stone-800 hover:border-toxic-neon hover:text-toxic-neon'
                    }`}
                  >
                    <Zap size={18} className={isLeverFlipped ? 'text-black font-bold animate-ping' : 'text-stone-400'} />
                  </button>
                </div>
              </div>

            </div>

            {/* BUTTONS: ADD TO BASKET INVENTORY */}
            <div className="mt-8 pt-4 border-t border-stone-900">
              {successMsg && (
                <div className="text-center text-[10px] font-mono text-toxic-neon mb-3 glow-text blink">
                  [ {successMsg} ]
                </div>
              )}
              
              <button
                id="mod-add-to-cart-btn"
                onClick={handleAddToCart}
                className="w-full py-3.5 bg-toxic-neon text-black font-orbitron text-xs font-black tracking-widest uppercase hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.4)] transition-all duration-300 select-none cursor-pointer flex items-center justify-center gap-2"
              >
                <Plus size={14} className="stroke-[3]" />
                [ ADD UPGRADED CHASSIS TO CART ]
              </button>
            </div>

          </div>

        </div>

      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.4; }
        }
        .blink {
          animation: blink 1.2s infinite;
        }
      `}</style>
    </section>
  );
}
