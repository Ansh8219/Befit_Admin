import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'dark' | 'light';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  colors: {
    bgPrimary: string;
    bgSecondary: string;
    bgElevated: string;
    bgHover: string;
    textPrimary: string;
    textSecondary: string;
    textTertiary: string;
    border: string;
    borderHover: string;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('dark');

  useEffect(() => {
    const savedTheme = localStorage.getItem('befit-theme') as Theme;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('befit-theme', newTheme);
  };

  const colors = theme === 'dark' ? {
    bgPrimary: '#000000',
    bgSecondary: '#050505',
    bgElevated: '#0A0A0A',
    bgHover: 'rgba(255, 255, 255, 0.03)',
    textPrimary: '#FFFFFF',
    textSecondary: '#B8B8B8',
    textTertiary: '#7A7A7A',
    border: 'rgba(255, 255, 255, 0.08)',
    borderHover: 'rgba(255, 255, 255, 0.15)',
  } : {
    bgPrimary: '#FFFFFF',
    bgSecondary: '#F8F8F8',
    bgElevated: '#FFFFFF',
    bgHover: 'rgba(0, 0, 0, 0.04)',
    textPrimary: '#000000',
    textSecondary: '#5A5A5A',
    textTertiary: '#8A8A8A',
    border: 'rgba(0, 0, 0, 0.12)',
    borderHover: 'rgba(0, 0, 0, 0.2)',
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, colors }}>
      <div style={{ background: colors.bgPrimary, minHeight: '100vh' }}>
        {children}
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
