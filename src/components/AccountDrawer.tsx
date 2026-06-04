/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, FormEvent } from 'react';
import { X, Shield, Lock, Award, Fingerprint, RefreshCw } from 'lucide-react';

interface AccountDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AccountDrawer({ isOpen, onClose }: AccountDrawerProps) {
  const [isRegistered, setIsRegistered] = useState(false);
  const [operatorName, setOperatorName] = useState('');
  const [rank, setRank] = useState('REBEL NOVICE');
  const [sectorId, setSectorId] = useState('SEC-8824');
  const [soundProfile, setSoundProfile] = useState('NUCLEAR BASS OVERLOAD');

  if (!isOpen) return null;

  const handleRegister = (e: FormEvent) => {
    e.preventDefault();
    if (operatorName.trim() === '') return;
    setIsRegistered(true);
  };

  const rollNewId = () => {
    setSectorId(`SEC-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end select-none font-mono" id="account-drawer">
      {/* Dark overlay backdrop */}
      <div 
        onClick={onClose} 
        className="absolute inset-0 bg-[#000000]/85 backdrop-blur-sm transition-opacity duration-300"
      />

      {/* Slideout Panel */}
      <div 
        className="relative w-full max-w-md bg-[#000000] border-l border-[#39FF14] shadow-[0_0_30px_rgba(57,255,20,0.1)] flex flex-col h-full z-10 transition-transform duration-300"
        id="account-panel"
      >
        {/* Header */}
        <div className="p-4 md:p-6 border-b border-[#1A1A1A] flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Fingerprint className="w-5 h-5 text-[#39FF14]" />
            <span className="text-sm uppercase text-gray-400">OPERATOR IDENTITY</span>
          </div>
          <button 
            onClick={onClose}
            className="p-1 text-gray-400 hover:text-[#39FF14] transition-colors border border-transparent hover:border-[#39FF14]"
            id="close-account-drawer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Section */}
        <div className="flex-1 overflow-y-auto p-4 md:p-6 justify-center">
          {!isRegistered ? (
            <form onSubmit={handleRegister} className="space-y-6">
              <div className="text-center py-6">
                <div className="inline-block p-3 border border-[#39FF14]/30 bg-[#0A0A0A] mb-4">
                  <Lock className="w-8 h-8 text-[#39FF14] stroke-1 animate-pulse" />
                </div>
                <h3 className="text-lg font-bold text-white uppercase font-display">RESTRICTED TOXIK ACCESS</h3>
                <p className="text-[11px] text-gray-500 uppercase mt-1">Authenticate your operator signature to join the Sound Outbreak.</p>
              </div>

              <div className="space-y-4 text-xs">
                <div>
                  <label className="block text-gray-400 uppercase mb-1.5 font-bold">OPERATOR CALL SIGN</label>
                  <input
                    type="text"
                    value={operatorName}
                    onChange={(e) => setOperatorName(e.target.value)}
                    placeholder="e.g. SLATE RIDER"
                    className="w-full bg-[#000000] border border-[#39FF14] p-3 text-white focus:outline-none uppercase placeholder-gray-800 font-bold"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-400 uppercase mb-1.5 font-bold">OUTBREAK RANK DESIGNATION</label>
                  <select
                    value={rank}
                    onChange={(e) => setRank(e.target.value)}
                    className="w-full bg-[#000000] border border-[#39FF14] p-3 text-white focus:outline-none uppercase font-bold"
                  >
                    <option value="REBEL NOVICE">REBEL NOVICE (LEVEL 1)</option>
                    <option value="SONIC ANARCHIST">SONIC ANARCHIST (LEVEL 4)</option>
                    <option value="HAZARD SUPERVISOR">HAZARD SUPERVISOR (LEVEL 7)</option>
                    <option value="TOXIK MASTERMIND">TOXIK MASTERMIND (O-X)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-gray-400 uppercase mb-1.5 font-bold flex justify-between">
                    <span>SECTOR DEPLOYMENT ID</span>
                    <button 
                      type="button" 
                      onClick={rollNewId}
                      className="text-[#39FF14] flex items-center space-x-1 hover:underline text-[9px]"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>ROLL ID</span>
                    </button>
                  </label>
                  <div className="w-full bg-[#0A0A0A] border border-[#1A1A1A] p-3 text-white font-mono uppercase font-bold text-center">
                    {sectorId}
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#39FF14] text-black hover:bg-white transition-all py-3.5 font-black text-xs uppercase"
              >
                GENERATE SIGNATURE SEC-KEYS
              </button>
            </form>
          ) : (
            <div className="space-y-6">
              {/* Operator Badge UI */}
              <div className="bg-[#0A0A0A] border border-[#39FF14] p-5 relative overflow-hidden flex flex-col justify-between aspect-2/3 shadow-[0_4px_20px_rgba(57,255,20,0.15)]">
                {/* Visual grid watermark lines */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(57,255,20,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(57,255,20,0.02)_1px,transparent_1px)] bg-[size:10px_10px] pointer-events-none" />

                <div className="flex justify-between items-start relative z-10">
                  <div className="flex items-center space-x-1.5">
                    <Shield className="w-5 h-5 text-[#39FF14]" />
                    <span className="text-[10px] text-gray-400 font-bold tracking-widest">TOXIK AUDIO SYSTEM SECURE</span>
                  </div>
                  <Award className="w-5 h-5 text-[#39FF14]" />
                </div>

                <div className="my-6 relative z-10 text-center">
                  <div className="w-16 h-16 border border-[#39FF14] bg-black flex items-center justify-center mx-auto mb-4 p-2">
                    <Fingerprint className="w-10 h-10 text-[#39FF14] animate-pulse" />
                  </div>
                  <h4 className="text-lg font-black text-white uppercase font-display tracking-tight truncate">
                    {operatorName}
                  </h4>
                  <div className="inline-block mt-1 bg-[#1A1A1A] px-2.5 py-0.5 text-[10px] text-[#39FF14] font-bold border border-[#39FF14]/20 uppercase">
                    {rank}
                  </div>
                </div>

                <div className="border-t border-[#1A1A1A] pt-4 flex justify-between font-mono text-[9px] text-gray-500 relative z-10">
                  <div>
                    <p>CONTAINMENT ACCESS</p>
                    <p className="text-white mt-0.5 font-bold">{sectorId}</p>
                  </div>
                  <div className="text-right">
                    <p>FREQ TUNING PRESET</p>
                    <p className="text-[#39FF14] mt-0.5 font-bold uppercase">{soundProfile}</p>
                  </div>
                </div>
              </div>

              {/* Extras options */}
              <div className="space-y-4">
                <span className="text-gray-500 text-[10px] uppercase font-bold tracking-widest block mb-1">
                  💡 OPERATOR PRESETS FOR TIMBRE CONTROL
                </span>
                <div className="grid grid-cols-2 gap-2.5 text-[10px] font-bold">
                  {[
                    'NUCLEAR BASS OVERLOAD',
                    'FRACTURED LATTICE CORE',
                    'VOCAL CLARITY TOX',
                    'FLAT STUDIO TRACE'
                  ].map((prof) => (
                    <button
                      key={prof}
                      onClick={() => setSoundProfile(prof)}
                      className={`p-2.5 border text-left uppercase transition-colors ${
                        soundProfile === prof 
                          ? 'bg-[#0A0A0A] border-[#39FF14] text-[#39FF14]' 
                          : 'bg-[#1A1A1A]/30 border-[#1A1A1A] text-gray-400 hover:border-gray-700'
                      }`}
                    >
                      {prof.split(' ').map((w,i)=> i===0 ? w : w[0]).join(' ')} - {prof}
                    </button>
                  ))}
                </div>

                <button
                  onClick={() => setIsRegistered(false)}
                  className="w-full bg-transparent border border-gray-800 text-gray-500 hover:border-red-500 hover:text-red-500 transition-colors py-2.5 uppercase font-bold text-xs"
                >
                  DE-LOG DEPOSIT SIGNATURE
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="p-4 md:p-6 bg-[#0A0A0A] border-t border-[#1A1A1A] text-center text-[9px] text-gray-600 font-bold uppercase tracking-wider">
          TOXIK SECURE LAB PROTOCOL v5.04 // OFFLINE VERIFIED
        </div>
      </div>
    </div>
  );
}
