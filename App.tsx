
import React, { useState, useEffect, useRef, useMemo } from 'react';
import { ThemeType, DisplayMode, Achievement, TimelineEvent, EmpireAsset, EditableSection } from './types';
import { THEMES, ACHIEVEMENTS as INITIAL_ACHIEVEMENTS, AI_AIR_TEAM, TIMELINE as INITIAL_TIMELINE, DEFAULT_EMPEROR_IMAGE, DEFAULT_LOGO_IMAGE, INITIAL_GREETING } from './constants';
import { ThemeToggle } from './components/ThemeToggle';
import { VoiceAssistant } from './components/VoiceAssistant';
import { BuildYourAI } from './components/BuildYourAI';
import { EmperorGreeting } from './components/EmperorGreeting';

const App: React.FC = () => {
  const [theme, setTheme] = useState<ThemeType>('stealth');
  const [displayMode, setDisplayMode] = useState<DisplayMode>('standard');
  const [scrolled, setScrolled] = useState(false);
  
  // Architect Mode State
  const [isEditMode, setIsEditMode] = useState(false);
  const [showPinOverlay, setShowPinOverlay] = useState(false);
  const [pinInput, setPinInput] = useState('');
  
  // Content State
  const [emperorImage, setEmperorImage] = useState(DEFAULT_EMPEROR_IMAGE);
  const [logoImage, setLogoImage] = useState(DEFAULT_LOGO_IMAGE);
  const [knowledgeBase, setKnowledgeBase] = useState("Emperor Khalid Rind is a visionary non-coder who built a 1.5M empire in 7 months. He leads the AI AIR team from Melbourne, Australia. He prioritizes clarity before automation.");
  
  const [tagline, setTagline] = useState<EditableSection>({
    content: "This is not just code. This is 7 months of blood, sweat, tears, and unwavering belief.",
    assets: []
  });
  const [vision, setVision] = useState<EditableSection>({
    content: "To empower the young generation — to show them that with persistence, vision, and the right AI partnership, anything is possible.",
    assets: []
  });
  const [achievements, setAchievements] = useState<Achievement[]>(INITIAL_ACHIEVEMENTS);
  
  // UI State
  const [showAssetInput, setShowAssetInput] = useState<{ section: string; index?: number } | null>(null);
  const [newAsset, setNewAsset] = useState({ name: '', url: '' });
  
  const profileInputRef = useRef<HTMLInputElement>(null);
  const logoInputRef = useRef<HTMLInputElement>(null);
  const assetFileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleUnlockClick = () => {
    if (isEditMode) {
      setIsEditMode(false);
    } else {
      setShowPinOverlay(true);
    }
  };

  const verifyPin = () => {
    if (pinInput === "106") {
      setIsEditMode(true);
      setShowPinOverlay(false);
      setPinInput('');
    } else {
      alert("ACCESS DENIED: INCORRECT PIN.");
      setPinInput('');
    }
  };

  const handleFileUpload = (setter: (val: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => setter(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAssetFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && showAssetInput) {
      const asset: EmpireAsset = {
        id: Math.random().toString(36).substr(2, 9),
        name: file.name,
        type: 'file',
        url: URL.createObjectURL(file)
      };
      attachAsset(asset);
    }
  };

  const attachAsset = (asset: EmpireAsset) => {
    if (!showAssetInput) return;
    const { section, index } = showAssetInput;
    if (section === 'tagline') setTagline(prev => ({ ...prev, assets: [...prev.assets, asset] }));
    else if (section === 'vision') setVision(prev => ({ ...prev, assets: [...prev.assets, asset] }));
    else if (section === 'achievement' && index !== undefined) {
      const updated = [...achievements];
      updated[index].assets = [...(updated[index].assets || []), asset];
      setAchievements(updated);
    }
    setShowAssetInput(null);
    setNewAsset({ name: '', url: '' });
  };

  const removeAsset = (section: string, assetId: string, index?: number) => {
    if (section === 'tagline') setTagline(prev => ({ ...prev, assets: prev.assets.filter(a => a.id !== assetId) }));
    else if (section === 'vision') setVision(prev => ({ ...prev, assets: prev.assets.filter(a => a.id !== assetId) }));
    else if (section === 'achievement' && index !== undefined) {
      const updated = [...achievements];
      updated[index].assets = updated[index].assets.filter(a => a.id !== assetId);
      setAchievements(updated);
    }
  };

  const colors = THEMES[theme];

  const modeClasses = useMemo(() => {
    switch (displayMode) {
      case 'parallax': return 'perspective-2000';
      case 'floating': return 'floating-world';
      case 'cinematic': return 'cinematic-glitch';
      default: return 'ai-stable';
    }
  }, [displayMode]);

  const ResourceList = ({ assets, section, index }: { assets: EmpireAsset[], section: string, index?: number }) => (
    <div className="flex flex-wrap gap-2 mt-6">
      {assets.map(asset => (
        <div key={asset.id} className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-white/5 border border-white/10 text-[9px] uppercase font-black hover:bg-white/10 transition-all group/asset shadow-sm hover:border-amber-500/30">
          <a href={asset.url} target="_blank" rel="noreferrer" className="flex items-center gap-2">
            <i className={`fa-solid ${asset.type === 'link' ? 'fa-link' : 'fa-file-lines'} opacity-40`}></i>
            <span className="truncate max-w-[120px]">{asset.name}</span>
          </a>
          {isEditMode && (
            <button onClick={() => removeAsset(section, asset.id, index)} className="text-red-400 opacity-0 group-hover/asset:opacity-100 transition-opacity">
              <i className="fa-solid fa-xmark"></i>
            </button>
          )}
        </div>
      ))}
      {isEditMode && (
        <button 
          onClick={() => setShowAssetInput({ section, index })}
          className="px-5 py-2 rounded-full bg-amber-500 text-black text-[10px] font-black hover:scale-105 active:scale-95 transition-all uppercase tracking-widest shadow-xl"
        >
          <i className="fa-solid fa-plus mr-2"></i> + ATTACH
        </button>
      )}
    </div>
  );

  return (
    <div className={`min-h-screen ${colors.background} ${colors.text} transition-all duration-1000 ${colors.font} ${modeClasses} selection:bg-amber-500 selection:text-black overflow-x-hidden ai-animation-container`}>
      
      {/* Background Kinetic Effects */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
        <div className="absolute top-1/4 left-1/4 w-[300px] md:w-[600px] h-[300px] md:h-[600px] bg-amber-500/10 rounded-full blur-[100px] md:blur-[150px] animate-kinetic-move"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[350px] md:w-[700px] h-[350px] md:h-[700px] bg-blue-500/10 rounded-full blur-[120px] md:blur-[200px] animate-kinetic-move" style={{ animationDelay: '3s' }}></div>
        <div className="absolute inset-0 bg-black/30 pointer-events-none"></div>
      </div>

      {/* Navigation (Optimized for Mobile & Redundancy Free) */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-4 md:px-8 py-4 md:py-6 ${scrolled ? 'bg-black/95 backdrop-blur-3xl border-b border-white/5 shadow-2xl' : 'bg-transparent'}`}>
        <div className="max-w-[1800px] mx-auto flex flex-col md:flex-row items-center gap-4 md:justify-between">
          
          {/* Logo & Lock Block */}
          <div className="flex items-center justify-between w-full md:w-auto gap-4">
            <div className="flex items-center gap-3 cursor-pointer group" onClick={() => isEditMode && logoInputRef.current?.click()}>
              <div className="relative w-10 h-10 md:w-14 md:h-14 rounded-xl md:rounded-2xl overflow-hidden border border-white/10 shadow-xl group-hover:scale-110 transition-transform duration-700 bg-stone-900 p-0.5">
                <img src={logoImage} alt="Logo" className="w-full h-full object-cover rounded-lg md:rounded-xl" />
                {isEditMode && <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"><i className="fa-solid fa-camera text-[10px]" /></div>}
              </div>
              <div className="flex flex-col">
                <span className="font-orbitron font-black text-lg md:text-2xl uppercase italic leading-none tracking-tighter text-glow">RIND EMPIRE</span>
                <span className="text-[7px] md:text-[9px] uppercase tracking-[0.4em] font-bold opacity-30">
                  {isEditMode ? 'IMPERIAL ARCHITECT' : 'NEURANEST AI'}
                </span>
              </div>
              <input type="file" ref={logoInputRef} className="hidden" onChange={handleFileUpload(setLogoImage)} />
            </div>

            <button 
              onClick={handleUnlockClick}
              className={`w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl flex items-center justify-center transition-all shadow-xl hover:rotate-6 ${isEditMode ? 'bg-amber-500 text-black' : 'bg-white/5 border border-white/10 text-white/40'}`}
            >
              <i className={`fa-solid ${isEditMode ? 'fa-unlock-keyhole' : 'fa-lock'} text-sm md:text-lg`} />
            </button>
          </div>

          {/* Unified Pills Section - Scrollable on Mobile */}
          <div className="flex items-center gap-3 w-full md:w-auto overflow-x-auto scrollbar-hide pb-2 md:pb-0 px-2">
            
            {/* Display Mode Pill */}
            <div className="flex items-center gap-1.5 bg-black/60 p-1 rounded-full border border-white/5 shadow-xl backdrop-blur-2xl flex-shrink-0">
              {['standard', 'parallax', 'floating', 'cinematic'].map(m => (
                <button 
                  key={m} 
                  onClick={() => setDisplayMode(m as any)} 
                  className={`px-4 md:px-6 py-2 text-[8px] md:text-[10px] uppercase font-black rounded-full transition-all duration-500 tracking-widest whitespace-nowrap ${displayMode === m ? 'bg-white text-black shadow-lg scale-105' : 'text-white/20 hover:text-white/50'}`}
                >
                  {m}
                </button>
              ))}
            </div>

            {/* Theme Toggle Pill (Using unified Component) */}
            <ThemeToggle currentTheme={theme} onThemeChange={setTheme} />
          </div>

        </div>
      </nav>

      <main className="relative z-10">
        <section className="relative min-h-screen flex items-center pt-48 md:pt-32 pb-20 px-6 md:px-12 lg:px-24 overflow-hidden">
          <div className="max-w-[1800px] mx-auto grid lg:grid-cols-2 gap-12 md:gap-40 items-center w-full">
            
            {/* Text Content */}
            <div className="space-y-10 md:space-y-16 order-2 lg:order-1 relative z-10 animate-ai-slide-in">
              <div className="inline-flex items-center gap-3 px-5 md:px-7 py-2 md:py-3 rounded-full bg-white/5 border border-white/10 backdrop-blur-3xl hover:border-amber-500/40 transition-all group cursor-default shadow-2xl">
                <span className={`w-2 md:w-3 h-2 md:h-3 rounded-full ${colors.accent} animate-ping shadow-[0_0_20px_rgba(245,158,11,1)]`} />
                <span className="text-[10px] md:text-[12px] uppercase tracking-[0.4em] md:tracking-[0.6em] font-black opacity-60">EMPIRE ACTIVE IN 2026</span>
              </div>
              
              <div className="relative">
                <h1 className="text-6xl sm:text-8xl md:text-[10rem] lg:text-[14rem] font-black leading-[0.8] md:leading-[0.7] tracking-tighter uppercase italic drop-shadow-2xl animate-kinetic-text text-glow">
                  EMPEROR
                </h1>
                <div className="absolute -bottom-4 md:-bottom-8 left-0 w-32 md:w-64 h-2 md:h-3 bg-gradient-to-r from-amber-500 to-transparent rounded-full"></div>
              </div>

              {/* Vision Box */}
              <div className="relative p-8 md:p-16 rounded-[3rem] md:rounded-[4.5rem] bg-[#0d131f]/80 border border-white/10 backdrop-blur-[100px] shadow-3xl group hover:border-amber-500/40 transition-all duration-[1s] transform-gpu hover:scale-[1.02]">
                <div className="absolute -top-6 -left-6 md:-top-8 md:-left-8 w-14 h-14 md:w-20 md:h-20 bg-amber-500 text-black rounded-2xl md:rounded-3xl flex items-center justify-center font-black text-xl md:text-3xl italic shadow-2xl z-20 animate-gentle-float">V</div>
                {isEditMode ? (
                  <textarea 
                    value={vision.content}
                    onChange={(e) => setVision(prev => ({ ...prev, content: e.target.value }))}
                    className="w-full bg-transparent border-none text-xl md:text-3xl lg:text-4xl font-light italic text-white/90 focus:outline-none min-h-[180px] leading-tight resize-none"
                  />
                ) : (
                  <p className="text-xl md:text-4xl lg:text-5xl font-light opacity-95 leading-tight italic tracking-tight">
                    "{vision.content}"
                  </p>
                )}
                <ResourceList assets={vision.assets} section="vision" />
              </div>

              <div className="max-w-2xl transform-gpu hover:translate-x-4 md:hover:translate-x-10 transition-all duration-[1.2s]">
                <EmperorGreeting />
              </div>

              <div className="pt-10 md:pt-16 border-l-4 md:border-l-8 border-amber-500/20 pl-8 md:pl-16 group hover:border-amber-500/60 transition-all duration-[1.5s]">
                <p className="text-[11px] md:text-[13px] uppercase tracking-[0.8em] font-black opacity-30 mb-6 md:mb-10">IMPERIAL DECREE • 2026</p>
                {isEditMode ? (
                  <textarea 
                    value={tagline.content}
                    onChange={(e) => setTagline(prev => ({ ...prev, content: e.target.value }))}
                    className="w-full bg-transparent border-none text-lg md:text-2xl text-white/50 focus:outline-none italic leading-relaxed resize-none h-32 md:h-48"
                  />
                ) : (
                  <p className="text-lg md:text-2xl lg:text-4xl font-light opacity-40 italic leading-snug group-hover:opacity-100 transition-all duration-[1.2s]">
                    "{tagline.content}"
                  </p>
                )}
                <ResourceList assets={tagline.assets} section="tagline" />
              </div>
            </div>

            {/* Profile Image - Responsive Sizes */}
            <div className="relative group order-1 lg:order-2 flex justify-center lg:justify-end perspective-3000 w-full">
              <div className="relative z-10 w-full max-w-[320px] sm:max-w-md md:max-w-2xl aspect-[3.2/4.2] rounded-[4rem] md:rounded-[12rem] overflow-hidden border border-white/5 shadow-3xl transform-gpu hover:rotate-y-[-5deg] md:hover:rotate-y-[-10deg] transition-all duration-[3s] bg-black">
                <img 
                  src={emperorImage} 
                  alt="Emperor" 
                  className="w-full h-full object-cover grayscale contrast-[1.3] hover:grayscale-0 transition-all duration-[3.5s] brightness-[0.8] hover:brightness-110 scale-100 hover:scale-[1.1]"
                  loading="eager"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 pointer-events-none"></div>
                
                {isEditMode && (
                  <button 
                    onClick={() => profileInputRef.current?.click()}
                    className="absolute inset-0 z-40 bg-black/90 flex flex-col items-center justify-center gap-6 md:gap-10 opacity-0 group-hover:opacity-100 transition-all backdrop-blur-3xl duration-1000"
                  >
                    <div className="w-20 h-20 md:w-28 md:h-28 rounded-full bg-amber-500 text-black flex items-center justify-center shadow-2xl hover:scale-125 transition-all">
                      <i className="fa-solid fa-camera-retro text-3xl md:text-5xl" />
                    </div>
                    <span className="text-[10px] md:text-[16px] font-black uppercase tracking-[0.5em] md:tracking-[1em] text-amber-500">RECODE MEDIA</span>
                  </button>
                )}
                <input type="file" ref={profileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload(setEmperorImage)} />
              </div>
              
              <div className="absolute top-0 right-0 p-10 md:p-20 pointer-events-none z-30 opacity-20">
                <div className="text-[10px] md:text-[14px] font-black uppercase tracking-[1.5em] md:tracking-[2em] text-white rotate-90 origin-right translate-x-12 translate-y-12">ESTABLISHED 2025</div>
              </div>
            </div>
          </div>
        </section>

        <BuildYourAI colors={colors} />
      </main>

      <footer className="py-32 md:py-52 px-6 md:px-12 border-t border-white/10 text-center bg-black/95 relative z-10">
        <div className="max-w-6xl mx-auto space-y-12 md:space-y-20 opacity-30 hover:opacity-100 transition-all duration-[2s] transform-gpu hover:scale-[1.02]">
          <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-10">
             <div className="w-12 h-12 md:w-16 md:h-16 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 p-1 shadow-2xl">
               <img src={logoImage} className="w-full h-full object-cover rounded-lg" />
             </div>
             <span className="font-orbitron font-black text-2xl md:text-6xl uppercase italic tracking-[0.2em] md:tracking-[0.4em] text-glow leading-none">KHALID RIND</span>
          </div>
          <p className="text-[10px] md:text-[14px] uppercase tracking-[1em] md:tracking-[1.5em] font-black text-amber-500/80">CEMENTED FOREVER • VISION 2026 • THE ARCHITECT</p>
        </div>
      </footer>

      {/* REIGN AUTHENTICATION GATE */}
      {showPinOverlay && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/99 backdrop-blur-[100px] p-4 md:p-6 animate-in fade-in duration-700">
          <div className="w-full max-w-lg bg-zinc-950 border border-amber-500/30 rounded-[4rem] md:rounded-[6rem] p-12 md:p-24 space-y-12 md:space-y-20 shadow-3xl animate-ai-zoom">
            <div className="text-center space-y-4 md:space-y-8">
              <div className="w-20 h-20 md:w-32 md:h-32 bg-amber-500/10 rounded-[2rem] md:rounded-[3rem] flex items-center justify-center mx-auto border border-amber-500/30 shadow-2xl animate-pulse">
                <i className="fa-solid fa-crown text-amber-500 text-3xl md:text-6xl"></i>
              </div>
              <h2 className="text-3xl md:text-5xl font-orbitron font-black uppercase text-white tracking-tighter italic text-glow">REIGN AUTH</h2>
              <p className="text-[10px] md:text-[14px] opacity-40 uppercase font-black tracking-widest">IMPERIAL PIN 106 REQUIRED</p>
            </div>
            
            <div className="space-y-8 md:space-y-12">
              <input
                type="password"
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && verifyPin()}
                autoFocus
                className="w-full bg-black border border-white/10 rounded-[2rem] md:rounded-[3rem] px-8 py-6 md:py-10 text-center text-4xl md:text-7xl font-black tracking-[0.5em] focus:border-amber-500 outline-none transition-all text-amber-500 shadow-inner"
                placeholder="****"
              />
              <div className="grid grid-cols-2 gap-4 md:gap-8">
                <button onClick={() => setShowPinOverlay(false)} className="px-6 py-4 md:px-10 md:py-8 rounded-2xl md:rounded-[2rem] border border-white/10 text-[10px] md:text-[14px] font-black uppercase tracking-widest hover:bg-white/5 transition-all">ABORT</button>
                <button onClick={verifyPin} className="px-6 py-4 md:px-10 md:py-8 rounded-2xl md:rounded-[2rem] bg-amber-500 text-black text-[10px] md:text-[14px] font-black uppercase tracking-widest shadow-2xl hover:scale-105 transition-all">UNLOCK</button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Global Asset Attachment Terminal */}
      {showAssetInput && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center bg-black/98 backdrop-blur-[80px] p-6 animate-ai-fade">
          <div className="w-full max-w-md bg-zinc-950 border border-white/10 rounded-[3rem] p-10 md:p-16 space-y-10 shadow-3xl">
            <h2 className="text-2xl md:text-3xl font-orbitron font-black uppercase text-white tracking-widest text-center text-glow">ATTACH KNOWLEDGE</h2>
            <div className="space-y-6">
              <input
                type="text"
                value={newAsset.name}
                onChange={(e) => setNewAsset(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-[10px] md:text-xs font-black tracking-widest uppercase focus:border-amber-500 outline-none"
                placeholder="RESOURCE ALIAS"
              />
              <input
                type="text"
                value={newAsset.url}
                onChange={(e) => setNewAsset(prev => ({ ...prev, url: e.target.value }))}
                className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-[10px] md:text-xs focus:border-amber-500 outline-none"
                placeholder="ENDPOINT URL"
              />
              <div className="grid grid-cols-2 gap-4 pt-4">
                <button onClick={() => setShowAssetInput(null)} className="px-4 py-4 rounded-xl border border-white/10 text-[9px] font-black uppercase tracking-widest">ABORT</button>
                <button onClick={() => attachAsset({ id: Date.now().toString(), name: newAsset.name || 'Resource', type: 'link', url: newAsset.url })} className="px-4 py-4 rounded-xl bg-white text-black text-[9px] font-black uppercase tracking-widest">DEPLOY</button>
              </div>
            </div>
          </div>
        </div>
      )}

      <input type="file" ref={assetFileInputRef} className="hidden" onChange={handleAssetFileUpload} />
      <VoiceAssistant isActive={true} knowledgeBase={knowledgeBase} />

      <style>{`
        @keyframes kinetic-move {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(40px, -40px) scale(1.05); }
        }
        @keyframes kinetic-text {
          0%, 100% { transform: skewX(0); filter: brightness(1); }
          50% { transform: skewX(-2deg); filter: brightness(1.2); }
        }
        @keyframes ai-zoom {
          from { transform: scale(0.8) translateY(100px); opacity: 0; filter: blur(20px); }
          to { transform: scale(1) translateY(0); opacity: 1; filter: blur(0); }
        }
        @keyframes ai-fade {
          from { opacity: 0; backdrop-filter: blur(0px); }
          to { opacity: 1; backdrop-filter: blur(80px); }
        }
        @keyframes gentle-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-ai-zoom { animation: ai-zoom 1.2s cubic-bezier(0.19, 1, 0.22, 1); }
        .animate-ai-fade { animation: ai-fade 0.8s ease-out; }
        .animate-kinetic-move { animation: kinetic-move 15s ease-in-out infinite; }
        .animate-kinetic-text { animation: kinetic-text 12s ease-in-out infinite; }
        .animate-gentle-float { animation: gentle-float 8s ease-in-out infinite; }
        .text-glow { text-shadow: 0 0 40px rgba(255,255,255,0.4), 0 0 80px rgba(245,158,11,0.2); }
        .perspective-2000 { perspective: 2000px; }
        .perspective-3000 { perspective: 3000px; }
        ::-webkit-scrollbar { display: none; }
        * { scrollbar-width: none; -ms-overflow-style: none; transition-timing-function: cubic-bezier(0.1, 1, 0.2, 1); }
      `}</style>
    </div>
  );
};

export default App;
