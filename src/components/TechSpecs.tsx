import React, { useState, useEffect } from 'react';
import { ShieldAlert, Cpu, Eye, Snowflake, Compass, WifiOff } from 'lucide-react';
import { audio } from '../lib/audio';
import { motion } from 'motion/react';

export default function TechSpecs() {
  const [ancLevel, setAncLevel] = useState(60); // sliding percentage 0 to 100
  const [activeSchemaTab, setActiveSchemaTab] = useState<'chassis' | 'anc' | 'thermals'>('chassis');
  const [simulatedDecibels, setSimulatedDecibels] = useState(48);

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    setAncLevel(val);
    // Db reduces as ANC increases (base noise level is 75db, filtered down to 5db)
    setSimulatedDecibels(Math.max(5, Math.round(75 - (val * 0.7))));
    
    // Play static ticks lightly
    if (val % 5 === 0) {
      audio.playHoverClick();
    }
  };

  const handleTabChange = (tab: 'chassis' | 'anc' | 'thermals') => {
    audio.playClick();
    setActiveSchemaTab(tab);
  };

  return (
    <section id="tech-specs-section" className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 bg-black cyber-grid flex flex-col items-center justify-center">
      {/* SECTION HEADER TRIMS */}
      <div className="max-w-6xl w-full text-center mb-12 select-none">
        <span className="text-[10px] text-toxic-lime font-mono tracking-widest font-bold uppercase block">// BLUEPRINT_SCHEMATIZATION</span>
        <h2 className="font-orbitron font-extrabold text-3xl sm:text-4xl text-white tracking-tight uppercase mt-1">
          COGNITIVE SCHEMATICS
        </h2>
        <p className="text-stone-400 text-sm max-w-md mx-auto mt-2 font-mono">
          Interactive scanning profiles pointing to high-pressure composite structures.
        </p>
      </div>

      <div className="max-w-6xl w-full bg-charcoal-card border border-stone-900 grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 md:p-8 relative">
        
        {/* LEFT COMPONENT: CORE ILLUSTRATION SCHEMATIC VIEWPORT */}
        <div className="lg:col-span-7 border border-stone-900 bg-black/60 relative p-6 flex flex-col items-center justify-center min-h-[350px] sm:min-h-[440px]">
          {/* Scientific Grid markings */}
          <div className="absolute inset-0 bg-radial-[circle_at_center,rgba(57,255,20,0.015)_0%,transparent_75%] pointer-events-none"></div>

          {/* ACTIVE GRAPHIC (depending on specs tab) */}
          <div className="relative w-full h-[300px] flex items-center justify-center">
            
            {/* LIME HUD CALLOUT POINTER LINES */}
            {activeSchemaTab === 'chassis' && (
              <>
                {/* Frame headband line */}
                <div className="absolute top-8 left-1/4 right-[45%] h-px border-t border-dashed border-toxic-neon/40 flex items-center justify-start">
                  <span className="w-1.5 h-1.5 bg-toxic-neon rounded-full -ml-[3px] animate-ping"></span>
                  <div className="absolute left-[38px] -top-5 font-mono text-[9px] text-toxic-neon font-bold tracking-widest bg-black px-1.5 border border-toxic-neon/20">
                    REINFORCED CARBON BAND
                  </div>
                </div>
                {/* Cup line */}
                <div className="absolute bottom-12 right-[18%] left-[45%] h-px border-t border-dashed border-toxic-neon/40 flex items-center justify-end">
                  <div className="absolute right-[45px] -bottom-5 font-mono text-[9px] text-toxic-neon font-bold tracking-widest bg-black px-1.5 border border-toxic-neon/20">
                    COMPOSITE MATTE CARAPACE
                  </div>
                  <span className="w-1.5 h-1.5 bg-toxic-neon rounded-full -mr-[3px] animate-ping"></span>
                </div>
              </>
            )}

            {activeSchemaTab === 'anc' && (
              <>
                {/* Speaker driver hotspot */}
                <div className="absolute top-[48%] left-[44%] w-[60px] h-[60px] border border-toxic-neon/50 rounded-full flex items-center justify-center animate-ping duration-3000"></div>
                <div className="absolute top-1/2 left-[50%] -translate-x-1/2 -translate-y-1/2 flex items-center gap-1">
                  <div className="font-mono text-[9px] font-black text-toxic-lime bg-black/90 p-2 border border-toxic-lime/30 uppercase tracking-widest text-center shadow-[0_0_12px_rgba(204,255,0,0.15)] select-none">
                    COGNITIVE COIL SHIELD ACTIVE: {ancLevel}%
                  </div>
                </div>
              </>
            )}

            {activeSchemaTab === 'thermals' && (
              <>
                {/* Gel padding layers with cryogenic blue colors */}
                <div className="absolute inset-0 bg-cyan-500/5 filter blur-[30px] rounded-full animate-pulse"></div>
                {/* Cushion Line */}
                <div className="absolute bottom-16 left-12 right-[42%] h-px border-t border-dashed border-cyan-400/40 flex items-center justify-start">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full -ml-[3px] animate-ping"></span>
                  <div className="absolute left-6 -top-5 font-mono text-[9px] text-cyan-400 font-bold tracking-widest bg-black px-1.5 border border-cyan-400/20">
                    LIQUID COLD-GEL CANALS
                  </div>
                </div>
              </>
            )}

            {/* Core Headset Asset (Colored/Themed matching specs overlay) */}
            <img
              src="/src/assets/images/venom_x_headset_1780567307734.png"
              alt="Venom-X Composite Map"
              className={`max-w-[75%] max-h-[75%] object-contain select-none transition-all duration-700 ${
                activeSchemaTab === 'thermals' 
                  ? 'hue-rotate-180 brightness-75' 
                  : activeSchemaTab === 'anc' 
                    ? `brightness-110 opacity-90 drop-shadow-[0_0_10px_rgba(204,255,0,${ancLevel/100})]`
                    : 'brightness-100'
              }`}
              referrerPolicy="no-referrer"
            />
          </div>

          {/* Lower technical details summary */}
          <div className="mt-4 w-full flex justify-between items-center text-[10px] font-mono text-stone-500 border-t border-stone-900 pt-3 select-none">
            <span>DIAGNOSTIC CORE: SECURE</span>
            <span className="text-white uppercase">MODE: {activeSchemaTab} SECTOR</span>
          </div>
        </div>

        {/* RIGHT COMPONENT: INTERACTIVE CONFIGURATION PANEL */}
        <div className="lg:col-span-5 flex flex-col justify-between py-2 select-none">
          <div className="flex flex-col gap-5">
            
            {/* HUD BUTTON CONTROLS */}
            <div className="flex border border-stone-800 p-1 bg-stone-950 font-orbitron font-bold text-[10px] tracking-widest text-[#a8a29e]">
              {(['chassis', 'anc', 'thermals'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={`flex-1 py-2 uppercase text-center cursor-pointer duration-300 transition-colors ${
                    activeSchemaTab === tab
                      ? 'bg-toxic-neon text-black font-black'
                      : 'hover:text-toxic-neon'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* TAB CONTENT 1: HIGH COMPOSITE CHASSIS */}
            {activeSchemaTab === 'chassis' && (
              <div className="flex flex-col gap-4 font-mono">
                <div>
                  <span className="text-toxic-neon text-xs font-bold block uppercase">// OBSIDIAN FRAME STRUCTURE</span>
                  <h3 className="text-white font-orbitron font-bold text-lg mt-0.5">STEALTH COMPOSITE CHASSIS</h3>
                  <p className="text-xs text-stone-400 mt-2 leading-relaxed">
                    Forged with reinforced carbon hybrid fibers. Features a micro-textured, light-absorbing carbon skin that completely absorbs light reflections, maintaining an ultra-premium stealth black profile.
                  </p>
                </div>
                
                <div className="border border-stone-900 bg-black p-3 text-[10px] text-stone-500 space-y-2">
                  <div className="flex justify-between">
                    <span>FRAME PRESSURE CAP:</span>
                    <span className="text-white">82,000 PSI RECTIFIED</span>
                  </div>
                  <div className="flex justify-between">
                    <span>MATTE DAMPING SPEC:</span>
                    <span className="text-toxic-neon">MICRO-POROUS RESISTANT</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: COGNITIVE ANC VOID SHIELD */}
            {activeSchemaTab === 'anc' && (
              <div className="flex flex-col gap-4 font-mono">
                <div>
                  <span className="text-toxic-lime text-xs font-bold block uppercase">// BIO-HAZARD HIGH SHIELDING</span>
                  <h3 className="text-white font-orbitron font-bold text-lg mt-0.5">BIO-HAZARD COGNITIVE ANC</h3>
                  <p className="text-xs text-stone-400 mt-2 leading-relaxed">
                    A dual-acting array of micro-acoustic sensors filters high-frequency industrial echoes and gaming clatter completely. Pull slider to filter ambient noise waves into a pure pitch-black cognitive void.
                  </p>
                </div>

                {/* SLIDER FOR ANC DOCK LIMITS */}
                <div className="border border-stone-900 bg-black p-4 space-y-4">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="text-stone-500 uppercase">Ambient Noise Level:</span>
                    <span className={`font-bold ${ancLevel > 75 ? 'text-toxic-neon glow-text' : 'text-stone-300'}`}>
                      {simulatedDecibels} dB {ancLevel >= 90 ? '[COGNITIVE VOID]' : ancLevel <= 20 ? '[URBAN CHAOS]' : '[FILTERED]'}
                    </span>
                  </div>

                  {/* CUSTOM RANGE SLIDER */}
                  <div className="relative">
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={ancLevel}
                      onChange={handleSliderChange}
                      className="w-full accent-toxic-neon cursor-crosshair bg-stone-900 h-1.5 rounded-lg appearance-auto"
                      style={{ cursor: 'pointer' }}
                    />
                  </div>

                  {/* VISUAL DIGITAL OSCILLOSCOPE WAVEFORM INTEGRATION */}
                  <div className="h-12 border border-stone-900 bg-stone-950/60 p-2 flex items-center justify-around overflow-hidden gap-0.5 relative">
                    {/* Visualizer bars that reduce in height as ANC increases */}
                    {Array.from({ length: 32 }).map((_, i) => {
                      // Height decreases drastically when ancLevel is high (flatten into flatline void)
                      const maxRandomHeight = Math.max(2, 40 - (ancLevel * 0.38));
                      const noiseFluctuation = Math.abs(Math.sin((i + i * 2))) * maxRandomHeight;
                      
                      return (
                        <div
                          key={i}
                          className="w-1 bg-toxic-neon/80 transition-all duration-200"
                          style={{
                            height: `${Math.max(2, noiseFluctuation)}px`,
                            opacity: ancLevel > 90 ? 0.2 : 0.8,
                          }}
                        ></div>
                      );
                    })}
                    {ancLevel > 90 && (
                      <div className="absolute inset-0 bg-toxic-neon/5 font-mono text-[8px] text-toxic-neon flex items-center justify-center tracking-widest font-black uppercase pointer-events-none">
                        ● COGNITIVE SILENCE ENGAGED
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 3: LIQUID THERMALS BLUEPRINTS */}
            {activeSchemaTab === 'thermals' && (
              <div className="flex flex-col gap-4 font-mono">
                <div>
                  <span className="text-cyan-400 text-xs font-bold block uppercase">// THERMAL DEFENSE LAB</span>
                  <h3 className="text-white font-orbitron font-bold text-lg mt-0.5">LIQUID-COOLING CORE</h3>
                  <p className="text-xs text-stone-400 mt-2 leading-relaxed">
                    Earcushions are lined internally with high-performance cryogenic silicon thermal compound compound canals. Instantly dissipates skin heat buildup, preserving custom optimal coolness during grueling 10-hour marathon sessions.
                  </p>
                </div>

                <div className="border border-stone-900 bg-black/95 p-3.5 flex gap-4 items-center border-l-2 border-l-cyan-400/80">
                  <Snowflake size={30} className="text-cyan-400 animate-pulse shrink-0" />
                  <div className="text-[10px]">
                    <span className="text-white font-bold block uppercase">CRYOGENIC MOLECULAR MATRIX</span>
                    <span className="text-stone-500 mt-1 block">
                      Active delta: -12°C below ambient threshold. Maintains safe thermoregulation recursively.
                    </span>
                  </div>
                </div>
              </div>
            )}

          </div>

          {/* FOOTER DIAGNOSTIC LOG */}
          <div className="border-t border-stone-900 pt-4 mt-8 flex items-center gap-2 font-mono text-[9px] text-stone-500">
            <Compass size={12} className="text-toxic-neon" />
            <span>CALIBRATION SYSTEMS LOG // SHA256 OVERRIDE APPROVED</span>
          </div>

        </div>

      </div>
    </section>
  );
}
