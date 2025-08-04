import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface Theme {
  id: string;
  name: string;
  description: string;
  type?: 'gradient' | 'image';
  backgroundImage?: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    background: string;
    backgroundSecondary: string;
    backgroundTertiary: string;
    text: string;
    textSecondary: string;
    border: string;
    gradient: string;
    gradientHover: string;
    gradientBackground: string;
    icon: string;
  };
}

export const themes: Theme[] = [
  {
    id: 'blue',
    name: 'Ocean Blue',
    description: 'Classic professional blue theme',
    colors: {
      primary: 'from-blue-600 to-indigo-600',
      secondary: 'from-blue-50 via-blue-50 to-indigo-100',
      accent: 'blue-600',
      background: 'from-slate-50 via-blue-50 to-indigo-100',
      backgroundSecondary: 'blue-50',
      backgroundTertiary: 'blue-100',
      text: 'slate-900',
      textSecondary: 'slate-600',
      border: 'blue-200',
      gradient: 'bg-gradient-to-r from-blue-600 to-indigo-600',
      gradientHover: 'hover:from-blue-700 hover:to-indigo-700',
      gradientBackground: 'from-blue-400/20 to-indigo-600/20',
      icon: 'blue-600'
    }
  },
  {
    id: 'purple',
    name: 'Royal Purple',
    description: 'Elegant purple and violet theme',
    colors: {
      primary: 'from-purple-600 to-violet-600',
      secondary: 'from-purple-50 via-purple-50 to-violet-100',
      accent: 'purple-600',
      background: 'from-slate-50 via-purple-50 to-violet-100',
      backgroundSecondary: 'purple-50',
      backgroundTertiary: 'purple-100',
      text: 'slate-900',
      textSecondary: 'slate-600',
      border: 'purple-200',
      gradient: 'bg-gradient-to-r from-purple-600 to-violet-600',
      gradientHover: 'hover:from-purple-700 hover:to-violet-700',
      gradientBackground: 'from-purple-400/20 to-violet-600/20',
      icon: 'purple-600'
    }
  },
  {
    id: 'emerald',
    name: 'Emerald Green',
    description: 'Fresh and modern green theme',
    colors: {
      primary: 'from-emerald-600 to-teal-600',
      secondary: 'from-emerald-50 via-emerald-50 to-teal-100',
      accent: 'emerald-600',
      background: 'from-slate-50 via-emerald-50 to-teal-100',
      backgroundSecondary: 'emerald-50',
      backgroundTertiary: 'emerald-100',
      text: 'slate-900',
      textSecondary: 'slate-600',
      border: 'emerald-200',
      gradient: 'bg-gradient-to-r from-emerald-600 to-teal-600',
      gradientHover: 'hover:from-emerald-700 hover:to-teal-700',
      gradientBackground: 'from-emerald-400/20 to-teal-600/20',
      icon: 'emerald-600'
    }
  },
  {
    id: 'orange',
    name: 'Sunset Orange',
    description: 'Warm and energetic orange theme',
    colors: {
      primary: 'from-orange-600 to-red-600',
      secondary: 'from-orange-50 via-orange-50 to-red-100',
      accent: 'orange-600',
      background: 'from-slate-50 via-orange-50 to-red-100',
      backgroundSecondary: 'orange-50',
      backgroundTertiary: 'orange-100',
      text: 'slate-900',
      textSecondary: 'slate-600',
      border: 'orange-200',
      gradient: 'bg-gradient-to-r from-orange-600 to-red-600',
      gradientHover: 'hover:from-orange-700 hover:to-red-700',
      gradientBackground: 'from-orange-400/20 to-red-600/20',
      icon: 'orange-600'
    }
  },
  {
    id: 'rose',
    name: 'Rose Pink',
    description: 'Soft and sophisticated pink theme',
    colors: {
      primary: 'from-rose-600 to-pink-600',
      secondary: 'from-rose-50 via-rose-50 to-pink-100',
      accent: 'rose-600',
      background: 'from-slate-50 via-rose-50 to-pink-100',
      backgroundSecondary: 'rose-50',
      backgroundTertiary: 'rose-100',
      text: 'slate-900',
      textSecondary: 'slate-600',
      border: 'rose-200',
      gradient: 'bg-gradient-to-r from-rose-600 to-pink-600',
      gradientHover: 'hover:from-rose-700 hover:to-pink-700',
      gradientBackground: 'from-rose-400/20 to-pink-600/20',
      icon: 'rose-600'
    }
  },
  {
    id: 'slate',
    name: 'Slate Gray',
    description: 'Minimalist monochrome theme',
    colors: {
      primary: 'from-slate-600 to-gray-600',
      secondary: 'from-slate-50 via-slate-50 to-gray-100',
      accent: 'slate-600',
      background: 'from-slate-50 via-slate-100 to-gray-200',
      backgroundSecondary: 'slate-50',
      backgroundTertiary: 'slate-100',
      text: 'slate-900',
      textSecondary: 'slate-600',
      border: 'slate-200',
      gradient: 'bg-gradient-to-r from-slate-600 to-gray-600',
      gradientHover: 'hover:from-slate-700 hover:to-gray-700',
      gradientBackground: 'from-slate-400/20 to-gray-600/20',
      icon: 'slate-600'
    }
  },
  {
    id: 'cyber',
    name: 'Cyber Neon',
    description: 'Futuristic neon cyberpunk theme',
    colors: {
      primary: 'from-cyan-500 to-blue-500',
      secondary: 'from-cyan-50 via-cyan-50 to-blue-100',
      accent: 'cyan-500',
      background: 'from-slate-900 via-blue-900 to-cyan-900',
      backgroundSecondary: 'cyan-50',
      backgroundTertiary: 'cyan-100',
      text: 'white',
      textSecondary: 'cyan-100',
      border: 'cyan-300',
      gradient: 'bg-gradient-to-r from-cyan-500 to-blue-500',
      gradientHover: 'hover:from-cyan-400 hover:to-blue-400',
      gradientBackground: 'from-cyan-400/30 to-blue-600/30',
      icon: 'cyan-500'
    }
  },
  {
    id: 'forest',
    name: 'Forest Nature',
    description: 'Earth tones with nature vibes',
    colors: {
      primary: 'from-green-700 to-emerald-600',
      secondary: 'from-green-50 via-green-50 to-emerald-100',
      accent: 'green-700',
      background: 'from-green-50 via-emerald-50 to-teal-50',
      backgroundSecondary: 'green-50',
      backgroundTertiary: 'green-100',
      text: 'slate-900',
      textSecondary: 'slate-700',
      border: 'green-200',
      gradient: 'bg-gradient-to-r from-green-700 to-emerald-600',
      gradientHover: 'hover:from-green-800 hover:to-emerald-700',
      gradientBackground: 'from-green-400/20 to-emerald-500/20',
      icon: 'green-700'
    }
  },
  {
    id: 'sunset',
    name: 'Tropical Sunset',
    description: 'Vibrant tropical sunset colors',
    colors: {
      primary: 'from-pink-500 to-orange-500',
      secondary: 'from-pink-50 via-orange-50 to-yellow-50',
      accent: 'pink-500',
      background: 'from-pink-50 via-orange-50 to-yellow-100',
      backgroundSecondary: 'pink-50',
      backgroundTertiary: 'pink-100',
      text: 'slate-900',
      textSecondary: 'slate-700',
      border: 'pink-200',
      gradient: 'bg-gradient-to-r from-pink-500 to-orange-500',
      gradientHover: 'hover:from-pink-600 hover:to-orange-600',
      gradientBackground: 'from-pink-400/25 to-orange-500/25',
      icon: 'pink-500'
    }
  },
  {
    id: 'galaxy',
    name: 'Galaxy Dark',
    description: 'Deep space galaxy theme',
    colors: {
      primary: 'from-purple-500 to-indigo-600',
      secondary: 'from-purple-900 via-indigo-900 to-blue-900',
      accent: 'purple-400',
      background: 'from-slate-900 via-purple-900 to-indigo-900',
      backgroundSecondary: 'purple-900',
      backgroundTertiary: 'purple-800',
      text: 'white',
      textSecondary: 'purple-100',
      border: 'purple-500',
      gradient: 'bg-gradient-to-r from-purple-500 to-indigo-600',
      gradientHover: 'hover:from-purple-400 hover:to-indigo-500',
      gradientBackground: 'from-purple-500/30 to-indigo-600/30',
      icon: 'purple-400'
    }
  },
  {
    id: 'mint',
    name: 'Fresh Mint',
    description: 'Cool minty fresh theme',
    colors: {
      primary: 'from-teal-500 to-cyan-500',
      secondary: 'from-teal-50 via-cyan-50 to-blue-50',
      accent: 'teal-500',
      background: 'from-teal-50 via-cyan-50 to-blue-50',
      backgroundSecondary: 'teal-50',
      backgroundTertiary: 'teal-100',
      text: 'slate-900',
      textSecondary: 'slate-700',
      border: 'teal-200',
      gradient: 'bg-gradient-to-r from-teal-500 to-cyan-500',
      gradientHover: 'hover:from-teal-600 hover:to-cyan-600',
      gradientBackground: 'from-teal-400/20 to-cyan-500/20',
      icon: 'teal-500'
    }
  },
  {
    id: 'coral',
    name: 'Coral Reef',
    description: 'Warm coral and aqua theme',
    colors: {
      primary: 'from-coral-500 to-teal-500',
      secondary: 'from-orange-50 via-pink-50 to-teal-50',
      accent: 'orange-500',
      background: 'from-orange-50 via-pink-50 to-teal-50',
      backgroundSecondary: 'orange-50',
      backgroundTertiary: 'orange-100',
      text: 'slate-900',
      textSecondary: 'slate-700',
      border: 'orange-200',
      gradient: 'bg-gradient-to-r from-orange-500 to-teal-500',
      gradientHover: 'hover:from-orange-600 hover:to-teal-600',
      gradientBackground: 'from-orange-400/20 to-teal-500/20',
      icon: 'orange-500'
    }
  },
  {
    id: 'lavender',
    name: 'Lavender Dreams',
    description: 'Soft lavender and purple theme',
    colors: {
      primary: 'from-violet-400 to-purple-500',
      secondary: 'from-violet-50 via-purple-50 to-fuchsia-50',
      accent: 'violet-500',
      background: 'from-violet-50 via-purple-50 to-fuchsia-50',
      backgroundSecondary: 'violet-50',
      backgroundTertiary: 'violet-100',
      text: 'slate-900',
      textSecondary: 'slate-700',
      border: 'violet-200',
      gradient: 'bg-gradient-to-r from-violet-400 to-purple-500',
      gradientHover: 'hover:from-violet-500 hover:to-purple-600',
      gradientBackground: 'from-violet-400/20 to-purple-500/20',
      icon: 'violet-500'
    }
  },
  {
    id: 'autumn',
    name: 'Autumn Leaves',
    description: 'Warm autumn colors theme',
    colors: {
      primary: 'from-amber-600 to-orange-600',
      secondary: 'from-amber-50 via-orange-50 to-red-50',
      accent: 'amber-600',
      background: 'from-amber-50 via-orange-50 to-red-50',
      backgroundSecondary: 'amber-50',
      backgroundTertiary: 'amber-100',
      text: 'slate-900',
      textSecondary: 'slate-700',
      border: 'amber-200',
      gradient: 'bg-gradient-to-r from-amber-600 to-orange-600',
      gradientHover: 'hover:from-amber-700 hover:to-orange-700',
      gradientBackground: 'from-amber-400/20 to-orange-600/20',
      icon: 'amber-600'
    }
  },
  {
    id: 'midnight',
    name: 'Midnight Blue',
    description: 'Deep midnight blue theme',
    colors: {
      primary: 'from-blue-800 to-indigo-900',
      secondary: 'from-blue-900 via-indigo-900 to-slate-900',
      accent: 'blue-400',
      background: 'from-slate-900 via-blue-900 to-indigo-900',
      backgroundSecondary: 'blue-900',
      backgroundTertiary: 'blue-800',
      text: 'white',
      textSecondary: 'blue-100',
      border: 'blue-400',
      gradient: 'bg-gradient-to-r from-blue-600 to-indigo-700',
      gradientHover: 'hover:from-blue-500 hover:to-indigo-600',
      gradientBackground: 'from-blue-600/30 to-indigo-700/30',
      icon: 'blue-400'
    }
  },
  // Image Themes
  {
    id: 'ocean-waves',
    name: 'Ocean Waves',
    description: 'Serene ocean waves background',
    type: 'image',
    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'%3E%3Cg fill-opacity=\'0.05\'%3E%3Cpolygon fill=\'%23000\' points=\'50 0 60 40 100 50 60 60 50 100 40 60 0 50 40 40\'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(135deg, rgba(59, 130, 246, 0.1) 0%, rgba(147, 51, 234, 0.1) 100%)',
    colors: {
      primary: 'from-blue-600 to-cyan-600',
      secondary: 'from-blue-50/80 via-cyan-50/80 to-teal-50/80',
      accent: 'blue-600',
      background: 'from-blue-50/90 via-cyan-50/90 to-teal-50/90',
      backgroundSecondary: 'blue-50/80',
      backgroundTertiary: 'blue-100/80',
      text: 'slate-900',
      textSecondary: 'slate-700',
      border: 'blue-200/60',
      gradient: 'bg-gradient-to-r from-blue-600 to-cyan-600',
      gradientHover: 'hover:from-blue-700 hover:to-cyan-700',
      gradientBackground: 'from-blue-400/20 to-cyan-600/20',
      icon: 'blue-600'
    }
  },
  {
    id: 'mountain-peaks',
    name: 'Mountain Peaks',
    description: 'Majestic mountain landscape',
    type: 'image',
    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'%3E%3Cg fill-opacity=\'0.08\'%3E%3Cpath d=\'M0 50l25-38 25 38 25-38 25 38v50H0z\' fill=\'%23000\'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)',
    colors: {
      primary: 'from-green-700 to-blue-700',
      secondary: 'from-green-50/80 via-emerald-50/80 to-blue-50/80',
      accent: 'green-700',
      background: 'from-green-50/90 via-emerald-50/90 to-blue-50/90',
      backgroundSecondary: 'green-50/80',
      backgroundTertiary: 'green-100/80',
      text: 'slate-900',
      textSecondary: 'slate-700',
      border: 'green-200/60',
      gradient: 'bg-gradient-to-r from-green-700 to-blue-700',
      gradientHover: 'hover:from-green-800 hover:to-blue-800',
      gradientBackground: 'from-green-400/20 to-blue-600/20',
      icon: 'green-700'
    }
  },
  {
    id: 'sunset-clouds',
    name: 'Sunset Clouds',
    description: 'Dreamy sunset with clouds',
    type: 'image',
    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'%3E%3Cg fill-opacity=\'0.06\'%3E%3Cpath d=\'M20 20c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10-10-4.5-10-10zm30 0c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10-10-4.5-10-10zm30 0c0-5.5 4.5-10 10-10s10 4.5 10 10-4.5 10-10 10-10-4.5-10-10z\' fill=\'%23000\'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(135deg, rgba(251, 146, 60, 0.1) 0%, rgba(244, 63, 94, 0.1) 100%)',
    colors: {
      primary: 'from-orange-500 to-pink-500',
      secondary: 'from-orange-50/80 via-pink-50/80 to-red-50/80',
      accent: 'orange-500',
      background: 'from-orange-50/90 via-pink-50/90 to-red-50/90',
      backgroundSecondary: 'orange-50/80',
      backgroundTertiary: 'orange-100/80',
      text: 'slate-900',
      textSecondary: 'slate-700',
      border: 'orange-200/60',
      gradient: 'bg-gradient-to-r from-orange-500 to-pink-500',
      gradientHover: 'hover:from-orange-600 hover:to-pink-600',
      gradientBackground: 'from-orange-400/20 to-pink-500/20',
      icon: 'orange-500'
    }
  },
  {
    id: 'northern-lights',
    name: 'Northern Lights',
    description: 'Mystical aurora borealis',
    type: 'image',
    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'%3E%3Cg fill-opacity=\'0.05\'%3E%3Cpath d=\'M0 0h100v20c-10 5-20 10-30 10s-20-5-30-10S20 25 10 20 0 15 0 10V0z\' fill=\'%23000\'/%3E%3Cpath d=\'M0 30h100v20c-10 5-20 10-30 10s-20-5-30-10-20 5-30 10S0 45 0 40V30z\' fill=\'%23000\'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(168, 85, 247, 0.1) 100%)',
    colors: {
      primary: 'from-green-400 to-purple-500',
      secondary: 'from-green-900/80 via-teal-900/80 to-purple-900/80',
      accent: 'green-400',
      background: 'from-slate-900/90 via-green-900/90 to-purple-900/90',
      backgroundSecondary: 'green-900/80',
      backgroundTertiary: 'green-800/80',
      text: 'white',
      textSecondary: 'green-100',
      border: 'green-400/60',
      gradient: 'bg-gradient-to-r from-green-400 to-purple-500',
      gradientHover: 'hover:from-green-300 hover:to-purple-400',
      gradientBackground: 'from-green-400/30 to-purple-500/30',
      icon: 'green-400'
    }
  },
  {
    id: 'starry-night',
    name: 'Starry Night',
    description: 'Peaceful starry night sky',
    type: 'image',
    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'%3E%3Cg fill-opacity=\'0.04\'%3E%3Cpolygon fill=\'%23fff\' points=\'10,10 12,6 14,10 18,8 14,12 12,16 10,12 6,14 10,10\'/%3E%3Cpolygon fill=\'%23fff\' points=\'70,20 72,16 74,20 78,18 74,22 72,26 70,22 66,24 70,20\'/%3E%3Cpolygon fill=\'%23fff\' points=\'30,70 32,66 34,70 38,68 34,72 32,76 30,72 26,74 30,70\'/%3E%3Cpolygon fill=\'%23fff\' points=\'80,80 82,76 84,80 88,78 84,82 82,86 80,82 76,84 80,80\'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(135deg, rgba(30, 41, 59, 0.95) 0%, rgba(79, 70, 229, 0.95) 100%)',
    colors: {
      primary: 'from-indigo-400 to-purple-400',
      secondary: 'from-slate-900/80 via-indigo-900/80 to-purple-900/80',
      accent: 'indigo-400',
      background: 'from-slate-900/95 via-indigo-900/95 to-purple-900/95',
      backgroundSecondary: 'indigo-900/80',
      backgroundTertiary: 'indigo-800/80',
      text: 'white',
      textSecondary: 'indigo-100',
      border: 'indigo-400/60',
      gradient: 'bg-gradient-to-r from-indigo-400 to-purple-400',
      gradientHover: 'hover:from-indigo-300 hover:to-purple-300',
      gradientBackground: 'from-indigo-400/30 to-purple-400/30',
      icon: 'indigo-400'
    }
  },
  {
    id: 'cherry-blossom',
    name: 'Cherry Blossom',
    description: 'Delicate cherry blossom petals',
    type: 'image',
    backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'100\' height=\'100\' viewBox=\'0 0 100 100\'%3E%3Cg fill-opacity=\'0.06\'%3E%3Cpath d=\'M20 20c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5zm-5 0c0 0 0-5 5-5s5 5 5 5-5 5-5 5-5-5-5-5zm15 0c0 0 0-5 5-5s5 5 5 5-5 5-5 5-5-5-5-5z\' fill=\'%23ffc0cb\'/%3E%3Cpath d=\'M70 60c0-2.8 2.2-5 5-5s5 2.2 5 5-2.2 5-5 5-5-2.2-5-5zm-5 0c0 0 0-5 5-5s5 5 5 5-5 5-5 5-5-5-5-5zm15 0c0 0 0-5 5-5s5 5 5 5-5 5-5 5-5-5-5-5z\' fill=\'%23ffc0cb\'/%3E%3C/g%3E%3C/svg%3E"), linear-gradient(135deg, rgba(252, 231, 243, 0.9) 0%, rgba(244, 114, 182, 0.1) 100%)',
    colors: {
      primary: 'from-pink-400 to-rose-500',
      secondary: 'from-pink-50/80 via-rose-50/80 to-red-50/80',
      accent: 'pink-500',
      background: 'from-pink-50/90 via-rose-50/90 to-red-50/90',
      backgroundSecondary: 'pink-50/80',
      backgroundTertiary: 'pink-100/80',
      text: 'slate-900',
      textSecondary: 'slate-700',
      border: 'pink-200/60',
      gradient: 'bg-gradient-to-r from-pink-400 to-rose-500',
      gradientHover: 'hover:from-pink-500 hover:to-rose-600',
      gradientBackground: 'from-pink-400/20 to-rose-500/20',
      icon: 'pink-500'
    }
  }
];

interface ThemeContextType {
  currentTheme: Theme;
  setTheme: (themeId: string) => void;
  themes: Theme[];
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [currentTheme, setCurrentTheme] = useState<Theme>(themes[0]); // Default to blue theme

  useEffect(() => {
    // Load saved theme from localStorage
    const savedThemeId = localStorage.getItem('intervox_theme');
    if (savedThemeId) {
      const savedTheme = themes.find(theme => theme.id === savedThemeId);
      if (savedTheme) {
        setCurrentTheme(savedTheme);
      }
    }
  }, []);

  const setTheme = (themeId: string) => {
    const theme = themes.find(t => t.id === themeId);
    if (theme) {
      setCurrentTheme(theme);
      localStorage.setItem('intervox_theme', themeId);
      
      // Update document root classes for dynamic theming
      document.documentElement.setAttribute('data-theme', themeId);
    }
  };

  useEffect(() => {
    // Set initial theme attribute
    document.documentElement.setAttribute('data-theme', currentTheme.id);
  }, [currentTheme]);

  return (
    <ThemeContext.Provider value={{ currentTheme, setTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
