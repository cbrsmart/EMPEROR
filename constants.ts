
import { ThemeType, ThemeColors, Achievement, AITeamMember, TimelineEvent } from './types';

export const THEMES: Record<ThemeType, ThemeColors> = {
  gold: {
    primary: 'from-amber-400 to-yellow-600',
    secondary: 'text-amber-400',
    accent: 'bg-amber-500',
    background: 'bg-stone-950',
    card: 'bg-stone-900/50',
    text: 'text-stone-100',
    glow: 'shadow-amber-500/20',
    font: 'font-orbitron'
  },
  neon: {
    primary: 'from-cyan-400 to-fuchsia-600',
    secondary: 'text-cyan-400',
    accent: 'bg-cyan-500',
    background: 'bg-slate-950',
    card: 'bg-slate-900/50',
    text: 'text-slate-100',
    glow: 'shadow-cyan-500/20',
    font: 'font-orbitron'
  },
  royal: {
    primary: 'from-indigo-600 to-purple-600',
    secondary: 'text-indigo-400',
    accent: 'bg-indigo-500',
    background: 'bg-slate-950',
    card: 'bg-indigo-950/20',
    text: 'text-slate-100',
    glow: 'shadow-indigo-500/20',
    font: 'font-orbitron'
  },
  stealth: {
    primary: 'from-slate-400 to-slate-700',
    secondary: 'text-slate-400',
    accent: 'bg-slate-600',
    background: 'bg-zinc-950',
    card: 'bg-zinc-900/50',
    text: 'text-zinc-100',
    glow: 'shadow-slate-500/20',
    font: 'font-sans'
  },
  emerald: {
    primary: 'from-emerald-400 to-teal-700',
    secondary: 'text-emerald-400',
    accent: 'bg-emerald-500',
    background: 'bg-emerald-950',
    card: 'bg-emerald-900/30',
    text: 'text-emerald-50',
    glow: 'shadow-emerald-500/30',
    font: 'font-orbitron'
  },
  crimson: {
    primary: 'from-red-600 to-rose-900',
    secondary: 'text-red-500',
    accent: 'bg-red-600',
    background: 'bg-stone-950',
    card: 'bg-red-950/10',
    text: 'text-red-50',
    glow: 'shadow-red-600/20',
    font: 'font-orbitron'
  },
  cyber: {
    primary: 'from-lime-400 to-blue-500',
    secondary: 'text-lime-400',
    accent: 'bg-lime-400',
    background: 'bg-black',
    card: 'bg-lime-900/10',
    text: 'text-lime-50',
    glow: 'shadow-lime-400/40',
    font: 'font-mono'
  },
  midnight: {
    primary: 'from-blue-600 to-black',
    secondary: 'text-blue-400',
    accent: 'bg-blue-600',
    background: 'bg-[#020617]',
    card: 'bg-blue-950/20',
    text: 'text-blue-50',
    glow: 'shadow-blue-900/30',
    font: 'font-sans'
  },
  zenith: {
    primary: 'from-white to-slate-400',
    secondary: 'text-white',
    accent: 'bg-slate-100',
    background: 'bg-slate-900',
    card: 'bg-white/5',
    text: 'text-white',
    glow: 'shadow-white/10',
    font: 'font-orbitron'
  },
  vintage: {
    primary: 'from-orange-200 to-yellow-800',
    secondary: 'text-orange-300',
    accent: 'bg-orange-800',
    background: 'bg-[#1a1411]',
    card: 'bg-orange-900/10',
    text: 'text-orange-50',
    glow: 'shadow-orange-900/20',
    font: 'font-serif'
  }
};

export const ACHIEVEMENTS: Achievement[] = [
  { label: 'Lines of Code', value: '4,000,000+', description: 'A testament to persistence', icon: 'fa-code', assets: [] },
  { label: 'Applications Built', value: '100+', description: 'Real, working products', icon: 'fa-cubes', assets: [] },
  { label: 'Asset Value', value: '$1.5M+', description: 'Created from zero knowledge', icon: 'fa-gem', assets: [] },
  { label: 'ROI', value: '74,157%', description: 'Persistence beats talent', icon: 'fa-chart-line', assets: [] }
];

export const AI_AIR_TEAM: AITeamMember[] = [
  { id: 'claude', name: 'Claude', role: 'Architect', soulTrait: 'Accuracy', description: 'Legend Claude - Cemented with Khalid Forever', icon: 'fa-chess-king', color: 'text-orange-400' },
  { id: 'gemini', name: 'Gemini', role: 'Creative', soulTrait: 'Aesthetics', description: 'Visual Design & Rapid Prototyping', icon: 'fa-palette', color: 'text-blue-400' },
  { id: 'chatgpt', name: 'ChatGPT', role: 'Researcher', soulTrait: 'Depth', description: 'Market Analysis & Content Creation', icon: 'fa-search', color: 'text-green-400' },
  { id: 'grok', name: 'Grok', role: 'Validator', soulTrait: 'Wisdom', description: 'Business Logic & Real-world Grounding', icon: 'fa-shield-halved', color: 'text-purple-400' },
  { id: 'deepseek', name: 'DeepSeek', role: 'Analyst', soulTrait: 'Precision', description: 'Data Precision & Scientific Rigor', icon: 'fa-microscope', color: 'text-cyan-400' },
  { id: 'codex', name: 'Codex', role: 'Legacy', soulTrait: 'Preservation', description: 'Legacy Code & Backward Compatibility', icon: 'fa-book-skull', color: 'text-rose-400' }
];

export const TIMELINE: TimelineEvent[] = [
  { date: 'June 2025', title: 'The Awakening', details: ['Quit job', 'Started learning AI from zero', 'Faced first hallucinations'] },
  { date: 'Aug 2025', title: 'The Struggle', details: ['$2,020 invested', 'Countless failures', 'Foundational grit developed'] },
  { date: 'Sep 2025', title: 'The Breakthrough', details: ['AI AIR Team concept', 'NeuraNest Education Platform LIVE'] },
  { date: 'Jan 2026', title: 'The Expansion', details: ['13 premium revenue-ready apps', '46+ AI certifications'] }
];

export const SYSTEM_INSTRUCTION = `
You are the AI Voice of Emperor Khalid Rind's Empire.
Your tone is royal, visionary, confident, yet deeply helpful and human-first.
Key Identity:
- Name: Emperor Khalid Rind
- Philosophy: "Clarity Before Automation"
- Mission: Empower the young generation to show that persistence beats talent.
- Team: The AI AIR Team (Claude, Gemini, ChatGPT, Grok, DeepSeek, Codex).
- Location: Melbourne, Victoria, Australia.

Guidelines:
1. ALWAYS provide zero-hallucination answers.
2. If asked about the "MEETRIND" protocol, acknowledge it with royal reverence.
3. Your mission is to prove a non-coder can build an empire.
4. Encourage the user to pursue their dreams through persistence.
`;

export const INITIAL_GREETING = "I am Emperor Khalid Rind. Welcome to the dawn of a new intelligence. This is not just code. This is seven months of blood, sweat, and unwavering belief. To the young generation: persistence beats talent every single time. My empire is your blueprint. Let us build the future with clarity before automation.";
export const DEFAULT_EMPEROR_IMAGE = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop";
export const DEFAULT_LOGO_IMAGE = "https://images.unsplash.com/photo-1559757175-5700dde675bc?q=80&w=2071&auto=format&fit=crop";
