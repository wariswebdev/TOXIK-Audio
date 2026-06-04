import React, { useState } from 'react';
import { Terminal, Cpu, Download, RefreshCw, Layers, CheckCircle, Flame } from 'lucide-react';
import { audio } from '../lib/audio';

export default function FirmwareView() {
  const [flashStatus, setFlashStatus] = useState<'idle' | 'flashing' | 'complete'>('idle');
  const [progress, setProgress] = useState(0);
  const [terminalLogs, setTerminalLogs] = useState<string[]>([]);

  const handleFlashTrigger = () => {
    if (flashStatus === 'flashing') return;

    audio.playClick();
    setFlashStatus('flashing');
    setProgress(0);
    setTerminalLogs([
      "BOOTING COMPRESSION LOADER...",
      "ACQUIRING HEADSET HANDSHAKE PORT...",
      "CONNECTING SERIAL TETHER // DEVICE CONNECTED"
    ]);

    const logsArray = [
      "ESTABLISHING BUFFER PARALLEL MATRIX (0x449F)...",
      "OPENING SECURE CRYPTO ENCRYPTED FLASH PORT...",
      "ERASING OLD MEMORY SECTOR BLOCKS 0x01 - 0xFC...",
      "ERASE COMPLETE. WRITING KERNEL MODULES...",
      "WRITING RESOURCE DATA BLOCKS [=============] 45%",
      "WRITING RESOURCE DATA BLOCKS [==================] 80%",
      "CONFIRMING SYNERGETIC HASH INTEGRITY (SHA256)...",
      "VERIFYING COGNITIVE DRIVER PARAMETERS...",
      "FIRMWARE INJECTED. REBOOTING HARDWARE UNIT...",
      "FIRMWARE FLASH CODENAME: [ TOXIK-V4.20 ] CORE COMPLETE"
    ];

    let currentLogIndex = 0;
    
    const interval = setInterval(() => {
      setProgress(prev => {
        const next = prev + 5;
        
        // Push relative logs at specific percentages to simulate organic flashing
        if (next % 10 === 0 && currentLogIndex < logsArray.length) {
          setTerminalLogs(l => [...l, logsArray[currentLogIndex]]);
          currentLogIndex++;
          audio.playHoverClick();
        }

        if (next >= 100) {
          clearInterval(interval);
          setFlashStatus('complete');
          audio.triggerBassDrop(); // final boot hum sweep upon successful update!
          return 100;
        }
        return next;
      });
    }, 150);
  };

  const handleResetFlasher = () => {
    audio.playClick();
    setFlashStatus('idle');
    setProgress(0);
    setTerminalLogs([]);
  };

  return (
    <section className="relative min-h-screen py-24 px-4 sm:px-6 lg:px-8 cyber-grid flex flex-col items-center justify-center">
      {/* GLOWING AMBIENT DECO BACKGROUND */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-red-500/5 rounded-full blur-[130px] pointer-events-none"></div>

      <div className="max-w-4xl w-full border border-stone-900 bg-black/95 p-6 md:p-10 relative">
        {/* Absolute header tag */}
        <div className="absolute top-0 left-0 right-0 h-8 bg-stone-950 border-b border-stone-900 px-4 flex items-center justify-between font-mono text-[9px] text-stone-500 select-none">
          <span>SECURE KERNEL UPDATER CORE // FLASH ENGINE</span>
          <span>SYNC: ACTIVE</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch mt-6">
          
          {/* LEFT COLUMN: ACTIVE MANIFEST STATS */}
          <div className="lg:col-span-4 flex flex-col justify-between font-mono text-xs text-stone-400 select-none">
            <div className="space-y-4">
              <div>
                <span className="text-[10px] text-toxic-neon font-bold block uppercase tracking-widest">// REVOLUTION KERNEL</span>
                <h3 className="font-orbitron font-black text-xl text-white mt-1 uppercase">VENOM SYS4</h3>
                <p className="text-[10px] text-stone-500 mt-1 leading-normal">
                  Install custom operating configurations to maximize sonic decibel capacity and lower impedance constraints on-the-fly.
                </p>
              </div>

              <div className="border border-stone-900 bg-stone-950 p-4 space-y-2 text-[10px]">
                <div className="flex justify-between border-b border-stone-900 pb-1">
                  <span>ACTIVE DEV KERNEL:</span>
                  <span className="text-white">v4.19 STABLE</span>
                </div>
                <div className="flex justify-between border-b border-stone-900 pb-1">
                  <span>UPGRADE TARGET:</span>
                  <span className="text-toxic-lime font-bold">v4.20 STAGE EXTRX</span>
                </div>
                <div className="flex justify-between">
                  <span>TETHER LINK:</span>
                  <span className="text-toxic-neon font-bold">115200 BAUD RATIO</span>
                </div>
              </div>

              <div className="border border-red-950/40 bg-red-950/5 p-4 border-l-2 border-l-red-500/50">
                <span className="text-[9px] text-red-400 font-bold block uppercase tracking-widest">⚠️ WARNING CORE REQUIREMENT</span>
                <span className="text-[9px] text-stone-500 mt-1 block leading-relaxed">
                  DO NOT UNPLUG OR DETACH VENOM TETHERS DURING KERNEL FLASH OPERATION. COULD CAUSE SYSTEM RECOIL OR HARDWARE CORRUPTION.
                </span>
              </div>
            </div>

            {flashStatus === 'idle' && (
              <button
                id="firmware-init-btn"
                onClick={handleFlashTrigger}
                className="w-full py-3 border border-toxic-neon bg-toxic-neon/10 hover:bg-toxic-neon hover:text-black font-orbitron font-extrabold text-[11px] tracking-widest uppercase transition-all duration-300 mt-6 cursor-pointer"
              >
                [ INITIATE SECURE FLASH ]
              </button>
            )}

            {flashStatus === 'complete' && (
              <button
                id="firmware-reset-btn"
                onClick={handleResetFlasher}
                className="w-full py-3 border border-toxic-lime bg-toxic-lime/10 hover:bg-toxic-lime hover:text-black font-orbitron font-extrabold text-[11px] tracking-widest uppercase transition-all duration-300 mt-6 cursor-pointer"
              >
                [ TEST FLASH FEEDBACK ]
              </button>
            )}
          </div>

          {/* RIGHT COLUMN: KERNEL CLI CONSOLE COMPONENT */}
          <div className="lg:col-span-8 border border-stone-900 bg-stone-950/60 p-5 flex flex-col justify-between h-[360px] md:h-auto min-h-[300px]">
            <div className="flex-1 font-mono text-[10px] text-toxic-neon space-y-1.5 overflow-y-auto max-h-[280px]">
              
              {flashStatus === 'idle' && (
                <div className="h-full flex flex-col items-center justify-center text-center text-stone-500 gap-3">
                  <Terminal size={30} className="text-stone-700 animate-pulse" />
                  <div>
                    <span className="uppercase text-xs tracking-wider block font-bold">TETHER FLASHER STANDBY</span>
                    <span className="text-[9px] mt-1 block">READY TO OVERWRITE COGNITIVE BLOCKBUFFERS REGIONS</span>
                  </div>
                </div>
              )}

              {flashStatus !== 'idle' && (
                <>
                  <div className="flex items-center gap-1.5 border-b border-stone-900 pb-2 text-white font-orbitron font-bold">
                    <RefreshCw size={12} className="text-toxic-neon animate-spin" />
                    <span className="uppercase tracking-widest text-[9px]">DEVICE SERIAL CONSOLE OUTPUT</span>
                  </div>
                  <div className="space-y-1 pt-2 font-mono text-[9.5px]">
                    {terminalLogs.map((log, index) => (
                      <p key={index} className="tracking-tight text-toxic-neon">
                        &gt;&gt; {log}
                      </p>
                    ))}
                    {flashStatus === 'flashing' && (
                      <div className="inline-block w-1.5 h-3 bg-toxic-neon animate-pulse"></div>
                    )}
                  </div>
                </>
              )}
            </div>

            {/* LOWER COGNITIVE PROGRESS BAR BAR FOR LIVE FLASHING TRANSITIONS */}
            {flashStatus !== 'idle' && (
              <div className="border-t border-stone-900 pt-4 mt-4 font-mono select-none">
                <div className="flex justify-between items-center text-[9px] text-stone-500 mb-2">
                  <span className="uppercase font-bold">WRITE PROGRESS INDICATOR:</span>
                  <span className={`${flashStatus === 'complete' ? 'text-toxic-lime' : 'text-toxic-neon'} font-bold`}>
                    {progress}% {flashStatus === 'complete' ? '[WRITE COMPLETE]' : '[FLASHING CORE]'}
                  </span>
                </div>
                
                <div className="w-full bg-stone-900 h-2 overflow-hidden border border-stone-850">
                  <div
                    className={`h-full transition-all duration-150 ${
                      flashStatus === 'complete' 
                        ? 'bg-toxic-lime shadow-[0_0_8px_#CCFF00]' 
                        : 'bg-toxic-neon shadow-[0_0_8px_#39FF14]'
                    }`}
                    style={{ width: `${progress}%` }}
                  ></div>
                </div>
              </div>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
