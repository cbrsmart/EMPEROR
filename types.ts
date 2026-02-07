
export type ThemeType = 'gold' | 'neon' | 'royal' | 'stealth' | 'emerald' | 'crimson' | 'cyber' | 'midnight' | 'zenith' | 'vintage';
export type DisplayMode = 'standard' | 'parallax' | 'floating' | 'cinematic' | 'minimalist';

export interface ThemeColors {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  card: string;
  text: string;
  glow: string;
  font: string;
}

export interface Achievement {
  label: string;
  value: string;
  description: string;
  icon: string;
  assets: EmpireAsset[];
}

export interface AITeamMember {
  id: string;
  name: string;
  role: string;
  soulTrait: string;
  description: string;
  icon: string;
  color: string;
}

export interface TimelineEvent {
  date: string;
  title: string;
  details: string[];
}

export interface EmpireAsset {
  id: string;
  name: string;
  type: 'link' | 'file';
  url: string;
}

export interface EditableSection {
  content: string;
  assets: EmpireAsset[];
}
