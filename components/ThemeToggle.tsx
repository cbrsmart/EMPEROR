
import React from 'react';
import { ThemeType } from '../types';

interface ThemeToggleProps {
  currentTheme: ThemeType;
  onThemeChange: (theme: ThemeType) => void;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({ currentTheme, onThemeChange }) => {
  const themes: ThemeType[] = ['gold', 'neon', 'royal', 'stealth'];

  return (
    <div className="flex items-center gap-1.5 bg-black/60 p-1.5 rounded-full border border-white/5 shadow-2xl backdrop-blur-2xl">
      {themes.map((theme) => (
        <button
          key={theme}
          onClick={() => onThemeChange(theme)}
          className={`
            px-7 py-2.5 rounded-full text-[10px] font-black uppercase tracking-widest transition-all duration-700
            ${currentTheme === theme 
              ? 'bg-white text-black shadow-2xl scale-105 transform translate-z-10' 
              : 'text-white/20 hover:text-white/50 hover:bg-white/5'}
          `}
        >
          {theme}
        </button>
      ))}
    </div>
  );
};
