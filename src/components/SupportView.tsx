/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { ChevronDown, FileText, Download, Cpu, HardDrive, RefreshCw, CheckCircle, AlertTriangle } from 'lucide-react';
import { faqs } from '../data';
import { FAQItem } from '../types';

export default function SupportView() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [activeTab, setActiveTab] = useState<'faqs' | 'manuals' | 'firmware'>('faqs');
  
  // Manuals Download State
  const [downloadingId, setDownloadingId] = useState<string | null>(null);
  const [downloadedIds, setDownloadedIds] = useState<string[]>([]);

  // Firmware Flash State
  const [selectedDevice, setSelectedDevice] = useState<string>('venom-x');
  const [flashProgress, setFlashProgress] = useState<number>(0);
  const [flashState, setFlashState] = useState<'idle' | 'flashing' | 'calibrating' | 'success'>('idle');

  const triggerDownload = (id: string, name: string) => {
    setDownloadingId(id);
    setTimeout(() => {
      setDownloadingId(null);
      setDownloadedIds(prev => [...prev, id]);
    }, 1800);
  };

  const startFirmwareFlash = () => {
    if (flashState !== 'idle') return;
    setFlashState('flashing');
    setFlashProgress(0);

    const interval = setInterval(() => {
      setFlashProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setFlashState('calibrating');
          // Start calibration phase
          setTimeout(() => {
            setFlashState('success');
          }, 1500);
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 100);
  };

  const resetFlasher = () => {
    setFlashState('idle');
    setFlashProgress(0);
  };

  const manualList = [
    { id: 'man-venomx', name: 'TOXIK Venom-X User Codex', size: '2.4 MB', type: 'PDF' },
    { id: 'man-mutagen', name: 'TOXIK Mutagen Buds Quick Specs', size: '1.2 MB', type: 'PDF' },
    { id: 'man-hazmat', name: 'Hazmat Tech-Shell Care Guide', size: '840 KB', type: 'PDF' },
  ];

  return (
    <div className="bg-[#000000] py-16 md:py-24 select-none font-sans" id="support-view-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Support Section Header */}
        <div className="border-b border-[#39FF14] pb-10 mb-12">
          <span className="font-mono text-xs text-[#39FF14] tracking-widest uppercase">
            ⚡ SUPPORT CRADLE / FIRMWARE CODES
          </span>
          <h1 className="text-3xl md:text-6xl font-black text-white tracking-tighter mt-4 font-display uppercase leading-none">
            Tactical Care Center
          </h1>
          <p className="text-sm md:text-base text-gray-500 mt-4 max-w-2xl uppercase font-mono">
            Direct interface to database FAQs, operation manuals, and flash hardware firmware pipelines.
          </p>
        </div>

        {/* View Navigation Sub-Tabs */}
        <div className="flex border-b border-white/10 mb-12 font-mono text-xs overflow-x-auto space-x-1">
          {[
            { id: 'faqs', label: '📖 COLLAPSED FAQS' },
            { id: 'manuals', label: '📂 CODEX MANUALS' },
            { id: 'firmware', label: '💾 FIRMWARE FLASH PIPELINE' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-6 py-4 border-b-2 font-bold uppercase transition-all whitespace-nowrap focus:outline-none ${
                activeTab === tab.id
                  ? 'border-[#39FF14] text-[#39FF14] bg-[#0A0A0A]'
                  : 'border-transparent text-gray-500 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* TABS 1: FAQs */}
        {activeTab === 'faqs' && (
          <div className="space-y-6 max-w-3xl" id="support-faq-tab">
            <h3 className="text-white text-md uppercase font-mono mb-6 flex items-center space-x-2">
              <span className="w-2 h-2 bg-[#39FF14] inline-block rounded-full"></span>
              <span>BROADCAST FAQS MATRIX</span>
            </h3>

            <div className="space-y-4 font-mono text-xs">
              {faqs.map((faq: FAQItem, idx) => {
                const isExpanded = activeFaq === idx;
                return (
                  <div 
                    key={idx} 
                    className="border border-white/10 bg-[#0A0A0A] hover:border-gray-800 transition-colors"
                  >
                    <button
                      onClick={() => setActiveFaq(isExpanded ? null : idx)}
                      className="w-full text-left p-5 flex items-center justify-between font-bold uppercase text-white hover:text-[#39FF14] transition-colors focus:outline-none"
                    >
                      <span className="pr-4 tracking-tight leading-relaxed">{faq.question}</span>
                      <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform duration-300 flex-shrink-0 ${
                        isExpanded ? 'rotate-180 text-[#39FF14]' : ''
                      }`} />
                    </button>
                    
                    {isExpanded && (
                      <div className="px-5 pb-5 border-t border-white/10 pt-4 text-gray-400 font-light leading-relaxed font-sans normal-case text-sm">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TABS 2: Manuals */}
        {activeTab === 'manuals' && (
          <div className="space-y-6 max-w-3xl" id="support-manuals-tab">
            <h3 className="text-white text-md uppercase font-mono mb-6 flex items-center space-x-2">
              <span className="w-2 h-2 bg-[#39FF14] inline-block rounded-full"></span>
              <span>TECHNICAL DOCUMENTS & COGNITIVE DIRECTORY</span>
            </h3>

            <div className="space-y-4 font-mono text-xs">
              {manualList.map((doc) => {
                const isDownloading = downloadingId === doc.id;
                const isCompleted = downloadedIds.includes(doc.id);

                return (
                  <div 
                    key={doc.id}
                    className="border border-white/10 bg-[#0A0A0A] p-5 flex flex-col md:flex-row items-center justify-between gap-4"
                  >
                    <div className="flex items-center space-x-4 w-full md:w-auto">
                      <div className="p-3 bg-black border border-white/10 text-gray-500">
                        <FileText className="w-6 h-6 text-[#39FF14]" />
                      </div>
                      <div>
                        <h4 className="text-white font-bold uppercase">{doc.name}</h4>
                        <div className="flex items-center space-x-2 mt-1 text-[10px] text-gray-500 uppercase">
                          <span>FORMAT: {doc.type}</span>
                          <span>•</span>
                          <span>SIZE: {doc.size}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => triggerDownload(doc.id, doc.name)}
                      disabled={isDownloading || isCompleted}
                      className={`w-full md:w-auto px-6 py-3 border font-bold uppercase text-center text-[10px] transition-all focus:outline-none flex items-center justify-center space-x-2 ${
                        isCompleted
                          ? 'border-[#39FF14] text-[#39FF14] bg-[#39FF14]/5'
                          : isDownloading
                          ? 'border-yellow-500 text-yellow-500 bg-yellow-500/5'
                          : 'border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14] hover:text-black'
                      }`}
                    >
                      {isCompleted ? (
                        <>
                          <CheckCircle className="w-4 h-4 animate-bounce" />
                          <span>DOCUMENT DOWNLOADED</span>
                        </>
                      ) : isDownloading ? (
                        <>
                          <RefreshCw className="w-4 h-4 animate-spin" />
                          <span>FETCHING CODEX SECRETS...</span>
                        </>
                      ) : (
                        <>
                          <Download className="w-4 h-4" />
                          <span>DOWNLOAD MANUAL CODEX</span>
                        </>
                      )}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TABS 3: Firmware */}
        {activeTab === 'firmware' && (
          <div className="space-y-6 max-w-3xl font-mono" id="support-firmware-tab">
            <h3 className="text-white text-md uppercase mb-6 flex items-center space-x-2">
              <span className="w-2 h-2 bg-[#39FF14] inline-block rounded-full"></span>
              <span>HAZARD FIRMWARE FLASHER UTILITY</span>
            </h3>

            {/* Simulated flasher module console */}
            <div className="border border-[#39FF14]/35 bg-[#0A0A0A] p-6 space-y-6 text-xs shadow-[0_4px_25px_rgba(57,255,20,0.05)]">
              <div className="flex justify-between items-center text-gray-500 pb-4 border-b border-white/10">
                <div className="flex items-center space-x-1">
                  <Cpu className="w-4 h-4 text-[#39FF14]" />
                  <span className="font-bold uppercase tracking-widest text-[#39FF14]">TERMINAL INTERFACE v1.42</span>
                </div>
                <span>STATUS: {flashState.toUpperCase()}</span>
              </div>

              {flashState === 'idle' && (
                <div className="space-y-5">
                  <div className="space-y-3">
                    <label className="block text-gray-400 font-bold uppercase">SELECT CONNECTED DEV DEVICE</label>
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => setSelectedDevice('venom-x')}
                        className={`p-4 border text-left uppercase ${
                          selectedDevice === 'venom-x'
                            ? 'bg-black border-[#39FF14] text-[#39FF14] font-bold'
                            : 'bg-black border-zinc-900 text-gray-500 hover:border-zinc-800'
                        }`}
                      >
                        🎧 TOXIK Venom-X Wireless
                      </button>
                      <button
                        onClick={() => setSelectedDevice('mutagen')}
                        className={`p-4 border text-left uppercase ${
                          selectedDevice === 'mutagen'
                            ? 'bg-black border-[#39FF14] text-[#39FF14] font-bold'
                            : 'bg-black border-zinc-900 text-gray-500 hover:border-zinc-800'
                        }`}
                      >
                        🔋 TOXIK Mutagen Buds
                      </button>
                    </div>
                  </div>

                  <div className="bg-black border border-white/10 p-4 text-gray-400 space-y-2">
                    <p className="font-bold text-white flex items-center">
                      <HardDrive className="w-3.5 h-3.5 mr-2 text-[#39FF14]" />
                      AVAILABLE FIRMWARE BLOCK
                    </p>
                    <p>REVISION: v2.84 • OUTBREAK BASS HARNESS MODE • SHA-256 CHECKED</p>
                    <p className="text-[10px] text-gray-600">This firmware injects a custom high-conductive Beryllium equalizer, increasing clean sub-bass range response by 4% under active cooling gel containment.</p>
                  </div>

                  <button
                    onClick={startFirmwareFlash}
                    className="w-full bg-[#39FF14] text-black hover:bg-white hover:text-black transition-colors font-bold uppercase py-4 text-center tracking-widest"
                  >
                    INJECT & FLASH FIRMWARE PATCH
                  </button>
                </div>
              )}

              {flashState === 'flashing' && (
                <div className="space-y-6 py-6 text-center">
                  <div className="text-gray-400 uppercase tracking-widest py-2">
                    ⚡ ERASING DEVICE SECTOR-BLOCKS & INJECTING RAW BASS...
                  </div>
                  
                  {/* Progress track */}
                  <div className="w-full bg-black border border-[#39FF14]/30 h-6">
                    <div 
                      className="bg-[#39FF14] h-full text-black font-extrabold flex items-center justify-end px-3 transition-all duration-100"
                      style={{ width: `${flashProgress}%` }}
                    >
                      {flashProgress}%
                    </div>
                  </div>

                  <div className="text-[10px] text-gray-500 uppercase tracking-wide">
                    ⚠️ PRO TIP: DO NOT REMOVE BRAIDED CABLE DURING WRITING STAGE. HIGH VOLTAGE BIAS IS RUNNING.
                  </div>
                </div>
              )}

              {flashState === 'calibrating' && (
                <div className="space-y-6 py-6 text-center">
                  <RefreshCw className="w-10 h-10 text-[#39FF14] animate-spin mx-auto" />
                  <div>
                    <div className="text-white uppercase tracking-widest font-bold">
                      🛠️ RUNNING HARDWARE CALIBRATION ROUTINES
                    </div>
                    <p className="text-[11px] text-gray-500 uppercase mt-1">Analyzing beryllium dynamic compliance curves...</p>
                  </div>
                </div>
              )}

              {flashState === 'success' && (
                <div className="space-y-6">
                  <div className="bg-[#39FF14]/5 border border-[#39FF14] p-5 text-center space-y-3">
                    <CheckCircle className="w-10 h-10 text-[#39FF14] mx-auto animate-bounce" />
                    <div>
                      <h4 className="text-white font-extrabold uppercase text-sm">FLASH COMPLETED SUCCESSFULLY</h4>
                      <p className="text-gray-400 mt-1 uppercase text-[10px]">Your {selectedDevice === 'venom-x' ? 'Venom-X' : 'Mutagen Buds'} is now running on custom sound registry v2.84.</p>
                    </div>
                  </div>

                  <div className="bg-black p-4 border border-white/10 space-y-1.5 font-mono text-[10px] text-gray-500">
                    <div className="text-white font-bold uppercase mb-1">🚀 CALIBRATION SUMMARY MANIFEST</div>
                    <div>• STATIC PORT PRESSURE: 1.02 ATOM (CERTIFIED)</div>
                    <div>• SUBSYSTEM BIAS VOLTAGE: 3.31V (STABILIZED)</div>
                    <div>• CRYO-GEL HEAT EQUILIBRIUM: 18.2 °C (STEADY)</div>
                  </div>

                  <button
                    onClick={resetFlasher}
                    className="w-full border border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14] hover:text-black transition-all py-3 font-bold uppercase"
                  >
                    CALIBRATE LATTICE SYSTEM AGAIN
                  </button>
                </div>
              )}

            </div>
          </div>
        )}

        {/* Support Ticket Section */}
        <div className="mt-16 bg-[#0A0A0A] border border-white/10 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-black border border-white/10 text-yellow-500">
              <AlertTriangle className="w-5 h-5 flex-shrink-0" />
            </div>
            <div>
              <h4 className="text-white text-sm font-bold uppercase tracking-tight font-display">
                OPERATOR GEAR FAILURE?
              </h4>
              <p className="font-mono text-xs text-gray-500 mt-1 uppercase leading-relaxed">
                If your Beryllium driver lattice has undergone mechanical containment breach, secure code lines immediately.
              </p>
            </div>
          </div>
          <button 
            onClick={() => alert('Support emergency code dispatched. Watch secure email.')}
            className="w-full md:w-auto bg-transparent border border-[#39FF14] text-[#39FF14] hover:bg-[#39FF14] hover:text-black font-mono text-xs font-bold py-3 px-6 uppercase tracking-widest transition-all"
          >
            DISPATCH SECTOR SOS TICKETS
          </button>
        </div>

      </div>
    </div>
  );
}
