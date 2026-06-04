/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ShieldAlert, Trash2, Zap, Flame } from 'lucide-react';

export default function AboutView() {
  return (
    <div className="bg-[#000000] py-16 md:py-24 select-none font-sans" id="about-us-view">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* About Splash Header */}
        <div className="border-b border-[#39FF14] pb-10 mb-16">
          <span className="font-mono text-xs text-[#39FF14] tracking-widest uppercase">
            ⚡ CODE RED REBEL DESIGNATION
          </span>
          <h1 className="text-4xl md:text-8xl font-black text-white tracking-tighter mt-4 font-display uppercase leading-none">
            Deafen <span className="text-[#39FF14]">The</span> Silence.
          </h1>
          <p className="text-base md:text-xl text-gray-400 mt-6 max-w-3xl uppercase font-light leading-relaxed">
            TOXIK Audio doesn’t design for the masses. We build sound weaponry for the anarchists, the nocturnal creators, and those who demand acoustic supremacy without corporate dilution.
          </p>
        </div>

        {/* Double-Column Manifesto Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-start">
          
          {/* Column 1: Core Text */}
          <div className="space-y-6 font-mono text-xs md:text-sm text-gray-400 leading-relaxed uppercase">
            <div className="flex items-start space-x-3 text-white">
              <ShieldAlert className="w-5 h-5 text-[#39FF14] flex-shrink-0 mt-0.5" />
              <h3 className="text-sm font-bold tracking-widest text-[#39FF14] uppercase">
                THE OUTBREAK CORE
              </h3>
            </div>
            
            <p>
              Modern audio brands have become stale, sanitized, and clinical. They sell plastic curves in pastel tones with volume-limited safety restrictions to avoid hurting middle-class ears.
            </p>
            <p className="border-l border-[#39FF14] pl-4 text-white font-bold my-4 bg-[#0A0A0A] py-3">
              "TOXIK WAS BORN IN THE NOISE. WE DO NOT APOLOGIZE FOR ULTRA-CONCENTRATED SUB-BASS."
            </p>
            <p>
              We took our designs and ripped away standard corporate curves. Our casings are made of fractured lattices that isolate internal vibrations under deep load. Our audio drivers are reinforced with beryllium, and our ear cushions are loaded with cryo-cooling gel so your head survives the sonic wave.
            </p>
          </div>

          {/* Column 2: Rebel Rules List (Bento-inspired columns) */}
          <div className="space-y-4">
            <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest block mb-1">
              🛠️ THE NO-DILUTION STATUTES
            </span>

            {[
              {
                icon: <Zap className="w-5 h-5 text-[#39FF14]" />,
                title: 'No Plastic Compromises',
                desc: 'Case structural grids are modeled after aerospace honeycomb layouts. Bulletproof durability, zero rattle.'
              },
              {
                icon: <Trash2 className="w-5 h-5 text-red-500" />,
                title: 'No Preset Ceilings',
                desc: 'Our equalizers allow absolute output routing. If you want nuclear sub-audible pressure levels, you get it.'
              },
              {
                icon: <Flame className="w-5 h-5 text-yellow-500" />,
                title: 'Sonic Hazard Warning',
                desc: 'Custom acoustics tailored strictly for electronic distortion, synthesizer heavywaves, and raw industrial noise.'
              }
            ].map((stat, i) => (
              <div 
                key={i} 
                className="bg-[#0A0A0A] border border-white/10 p-5 flex items-start space-x-4 hover:border-[#39FF14] transition-all"
              >
                <div className="p-2.5 bg-black border border-white/10 flex-shrink-0">
                  {stat.icon}
                </div>
                <div>
                  <h4 className="font-display font-semibold text-white uppercase text-sm tracking-tight">
                    {stat.title}
                  </h4>
                  <p className="font-mono text-[11px] text-gray-500 uppercase mt-1">
                    {stat.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Decorative branding bar */}
        <div className="mt-20 p-8 border border-dashed border-white/10 flex flex-col md:flex-row items-center justify-between bg-black">
          <div className="font-mono text-[10px] text-gray-500 uppercase flex items-center space-x-2">
            <span className="w-2.5 h-2.5 bg-[#39FF14] inline-block animate-ping rounded-full pointer-events-none"></span>
            <span>SYSTEM OVERWATCH ACTIVE: SECTOR-9 SIGNAL DEPLOYED</span>
          </div>
          <p className="font-mono text-[10px] text-[#39FF14] font-bold uppercase mt-4 md:mt-0 tracking-widest">
            TOXIK AUDIO REBELLION LABS © 2026
          </p>
        </div>

      </div>
    </div>
  );
}
