
import React, { useState, useRef } from 'react';
import { AI_AIR_TEAM } from '../constants';
import { AITeamMember, ThemeColors, EmpireAsset } from '../types';

interface BuildYourAIProps {
  colors: ThemeColors;
}

interface SlotState {
  member: AITeamMember | null;
  assets: EmpireAsset[];
}

export const BuildYourAI: React.FC<BuildYourAIProps> = ({ colors }) => {
  const [composition, setComposition] = useState<Record<string, SlotState>>({
    "Primary Lead": { member: AI_AIR_TEAM[0], assets: [] },
    "Creative Engine": { member: AI_AIR_TEAM[1], assets: [] },
    "Quality Control": { member: AI_AIR_TEAM[3], assets: [] },
    "Data Scientist": { member: null, assets: [] }
  });

  const [showLinkInput, setShowLinkInput] = useState<string | null>(null);
  const [newLink, setNewLink] = useState({ name: '', url: '' });
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeSlotRef = useRef<string | null>(null);

  const slots = Object.keys(composition);

  const assignMember = (slot: string, member: AITeamMember) => {
    setComposition(prev => ({ 
      ...prev, 
      [slot]: { ...prev[slot], member } 
    }));
  };

  const removeMember = (slot: string) => {
    setComposition(prev => ({ 
      ...prev, 
      [slot]: { ...prev[slot], member: null } 
    }));
  };

  const addAsset = (slot: string, asset: EmpireAsset) => {
    setComposition(prev => ({
      ...prev,
      [slot]: { ...prev[slot], assets: [...prev[slot].assets, asset] }
    }));
    setShowLinkInput(null);
    setNewLink({ name: '', url: '' });
  };

  const removeAsset = (slot: string, assetId: string) => {
    setComposition(prev => ({
      ...prev,
      [slot]: { ...prev[slot], assets: prev[slot].assets.filter(a => a.id !== assetId) }
    }));
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const slot = activeSlotRef.current;
    if (file && slot) {
      const asset: EmpireAsset = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: 'file',
        url: URL.createObjectURL(file)
      };
      addAsset(slot, asset);
    }
  };

  return (
    <section className="py-20 md:py-24 px-4 md:px-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto space-y-12">
        <div className="text-center space-y-4">
          <h2 className={`${colors.font} text-4xl md:text-7xl font-black uppercase tracking-tighter`}>
            Assemble Your <span className={colors.secondary}>AI Empire</span>
          </h2>
          <p className="opacity-40 italic text-sm md:text-lg uppercase tracking-widest">"Mission-critical unit deployment and resource synchronization."</p>
        </div>

        <div className="flex flex-col lg:grid lg:grid-cols-3 gap-8">
          {/* Slots - Mobile First Stacking */}
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            {slots.map((slot) => (
              <div key={slot} className={`${colors.card} p-6 md:p-8 rounded-[2rem] border border-white/5 flex flex-col min-h-[320px] transition-all hover:border-white/20 group relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/5 rounded-bl-[5rem] translate-x-12 -translate-y-12 group-hover:translate-x-10 group-hover:-translate-y-10 transition-transform" />
                
                <div className="flex-1 space-y-6">
                  <div className="flex justify-between items-start">
                    <p className="text-[9px] uppercase tracking-[0.4em] font-black opacity-40">{slot}</p>
                    {composition[slot].member && (
                      <button 
                        onClick={() => removeMember(slot)}
                        className="text-[10px] uppercase font-bold text-red-500/50 hover:text-red-500 transition-colors z-10"
                      >
                        Deactivate
                      </button>
                    )}
                  </div>

                  {composition[slot].member ? (
                    <div className="flex items-center gap-4 animate-in fade-in slide-in-from-left-4">
                      <div className={`w-14 h-14 md:w-16 md:h-16 rounded-2xl bg-white/5 flex items-center justify-center shadow-inner border border-white/5`}>
                        <i className={`fa-solid ${composition[slot].member?.icon} ${composition[slot].member?.color} text-2xl md:text-3xl`}></i>
                      </div>
                      <div>
                        <h4 className="font-black text-xl md:text-2xl italic uppercase tracking-tight leading-none mb-1">{composition[slot].member?.name}</h4>
                        <p className="text-[10px] opacity-40 font-black uppercase tracking-[0.2em]">{composition[slot].member?.soulTrait} Core</p>
                      </div>
                    </div>
                  ) : (
                    <div className="py-6 border-2 border-dashed border-white/5 rounded-2xl flex flex-col items-center justify-center opacity-40">
                      <i className="fa-solid fa-plus-circle text-2xl mb-2" />
                      <p className="text-[10px] uppercase font-bold tracking-widest">Assign Intelligence</p>
                    </div>
                  )}

                  {/* Assets List */}
                  <div className="space-y-3 pt-2">
                    <p className="text-[8px] uppercase tracking-[0.3em] font-black opacity-30">Synchronized Endpoints</p>
                    <div className="flex flex-wrap gap-2 max-h-[100px] overflow-y-auto scrollbar-hide">
                      {composition[slot].assets.map((asset) => (
                        <div key={asset.id} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-[9px] group/asset hover:bg-white/10 transition-colors">
                          <i className={`fa-solid ${asset.type === 'link' ? 'fa-link' : 'fa-file-lines'} opacity-40`}></i>
                          <span className="font-black opacity-80 max-w-[80px] truncate uppercase">{asset.name}</span>
                          <button onClick={() => removeAsset(slot, asset.id)} className="opacity-0 group-hover/asset:opacity-100 text-red-400 hover:text-red-300 transition-all ml-1">
                            <i className="fa-solid fa-trash-can text-[10px]"></i>
                          </button>
                        </div>
                      ))}
                      {composition[slot].assets.length === 0 && <span className="text-[9px] opacity-20 italic">Offline Resources</span>}
                    </div>
                  </div>
                </div>

                {/* Resource Actions */}
                <div className="pt-6 flex gap-2">
                  <button 
                    onClick={() => setShowLinkInput(slot)}
                    className="flex-1 py-3 px-4 rounded-xl bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-plus"></i> Link
                  </button>
                  <button 
                    onClick={() => {
                      activeSlotRef.current = slot;
                      fileInputRef.current?.click();
                    }}
                    className="flex-1 py-3 px-4 rounded-xl bg-white/5 border border-white/5 text-[9px] font-black uppercase tracking-[0.2em] hover:bg-white/10 transition-all flex items-center justify-center gap-2"
                  >
                    <i className="fa-solid fa-paperclip"></i> File
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Selection Pool - Reponsive Floating Menu on Mobile */}
          <div className="bg-black/80 backdrop-blur-3xl border border-white/10 rounded-[2rem] md:rounded-[3rem] p-6 md:p-8 space-y-6 shadow-2xl h-fit sticky top-24 lg:top-32 order-3">
            <div className="space-y-2 text-center lg:text-left">
              <h3 className="font-black uppercase tracking-[0.3em] text-xs text-amber-400">Tactical Pool</h3>
              <p className="text-[9px] opacity-40 leading-relaxed uppercase font-black tracking-[0.1em] italic">
                "Select a unit to deploy into an available slot."
              </p>
            </div>
            
            <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-2 gap-3 md:gap-4 overflow-x-auto lg:overflow-visible pb-2 lg:pb-0">
              {AI_AIR_TEAM.map((member) => (
                <button
                  key={member.id}
                  onClick={() => {
                    const emptySlot = slots.find(s => !composition[s].member);
                    if (emptySlot) assignMember(emptySlot, member);
                  }}
                  className="group flex flex-col items-center justify-center min-w-[80px] p-4 md:p-5 rounded-2xl md:rounded-3xl bg-white/5 border border-white/5 hover:border-amber-500/50 transition-all hover:scale-105 active:scale-95"
                >
                  <i className={`fa-solid ${member.icon} ${member.color} text-xl md:text-2xl mb-2 md:mb-3 group-hover:scale-125 transition-transform`}></i>
                  <span className="text-[8px] md:text-[9px] font-black uppercase tracking-widest opacity-60 group-hover:opacity-100">{member.name}</span>
                </button>
              ))}
            </div>
            <p className="text-[8px] text-center opacity-20 uppercase font-bold tracking-[0.5em]">Scroll for more units</p>
          </div>
        </div>
      </div>

      {/* Shared File Input */}
      <input type="file" ref={fileInputRef} className="hidden" onChange={handleFileUpload} />

      {/* Link Input Modal */}
      {showLinkInput && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center bg-black/95 backdrop-blur-md p-4 animate-in zoom-in duration-300">
          <div className="w-full max-w-sm bg-stone-900 border border-amber-500/20 rounded-[2.5rem] p-8 space-y-6 shadow-2xl">
            <div className="space-y-1 text-center">
              <h2 className="text-lg font-orbitron font-black uppercase tracking-widest text-amber-400">Imperial Endpoint</h2>
              <p className="text-[8px] opacity-40 uppercase font-black tracking-[0.3em]">Attach external intelligence source</p>
            </div>
            <div className="space-y-4">
              <div className="space-y-2">
                <input
                  type="text"
                  value={newLink.name}
                  onChange={(e) => setNewLink(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 text-xs font-black tracking-widest uppercase focus:border-amber-400/50 outline-none transition-all"
                  placeholder="Asset Alias"
                />
              </div>
              <div className="space-y-2">
                <input
                  type="text"
                  value={newLink.url}
                  onChange={(e) => setNewLink(prev => ({ ...prev, url: e.target.value }))}
                  className="w-full bg-black/50 border border-white/10 rounded-2xl px-5 py-4 text-xs focus:border-amber-400/50 outline-none transition-all"
                  placeholder="Intelligence URL (https://...)"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setShowLinkInput(null)}
                  className="flex-1 px-4 py-4 rounded-xl border border-white/10 hover:bg-white/5 transition-colors uppercase text-[9px] font-black tracking-[0.2em]"
                >
                  Abort
                </button>
                <button
                  onClick={() => addAsset(showLinkInput, { id: Date.now().toString(), name: newLink.name || 'Resource', type: 'link', url: newLink.url })}
                  className="flex-1 px-4 py-4 rounded-xl bg-amber-500 text-black hover:bg-amber-400 transition-all uppercase text-[9px] font-black tracking-[0.2em]"
                >
                  Deploy Link
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
