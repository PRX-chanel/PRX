import React, { createContext, useState, useEffect, useContext, ReactNode } from 'react';

type Theme = 'light' | 'dark';
type AccentColor = 'indigo' | 'teal' | 'rose' | 'amber';

interface AccentColorValues {
  [key: string]: string;
}

const accentColorMap: Record<AccentColor, AccentColorValues> = {
    indigo: {
        '--color-primary-50': '235 96% 96%', '--color-primary-100': '233 92% 91%', '--color-primary-200': '232 91% 85%', '--color-primary-300': '233 88% 76%', '--color-primary-400': '235 83% 66%', '--color-primary-500': '239 75% 58%', '--color-primary-600': '243 65% 50%', '--color-primary-700': '244 57% 44%', '--color-primary-800': '244 52% 38%', '--color-primary-900': '242 46% 31%', '--color-primary-950': '244 47% 18%',
    },
    teal: {
        '--color-primary-50': '162 87% 95%', '--color-primary-100': '166 84% 89%', '--color-primary-200': '168 83% 79%', '--color-primary-300': '170 80% 66%', '--color-primary-400': '171 76% 51%', '--color-primary-500': '173 80% 40%', '--color-primary-600': '174 85% 33%', '--color-primary-700': '175 80% 28%', '--color-primary-800': '176 74% 24%', '--color-primary-900': '177 67% 20%', '--color-primary-950': '178 60% 11%',
    },
    rose: {
        '--color-primary-50': '349 100% 96%', '--color-primary-100': '348 100% 92%', '--color-primary-200': '347 97% 86%', '--color-primary-300': '347 94% 77%', '--color-primary-400': '347 91% 68%', '--color-primary-500': '347 89% 61%', '--color-primary-600': '347 90% 50%', '--color-primary-700': '346 83% 43%', '--color-primary-800': '345 81% 37%', '--color-primary-900': '343 80% 31%', '--color-primary-950': '342 77% 20%',
    },
    amber: {
        '--color-primary-50': '43 100% 96%', '--color-primary-100': '43 100% 90%', '--color-primary-200': '44 98% 81%', '--color-primary-300': '44 97% 70%', '--color-primary-400': '44 96% 59%', '--color-primary-500': '40 96% 54%', '--color-primary-600': '35 95% 48%', '--color-primary-700': '30 90% 42%', '--color-primary-800': '27 88% 36%', '--color-primary-900': '25 88% 31%', '--color-primary-950': '23 83% 18%',
    }
}


interface ThemeContextType {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  accentColor: AccentColor;
  setAccentColor: (color: AccentColor) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>(() => (localStorage.getItem('theme') as Theme) || 'dark');
  const [accentColor, setAccentColor] = useState<AccentColor>(() => (localStorage.getItem('accentColor') as AccentColor) || 'indigo');

  useEffect(() => {
    const root = window.document.documentElement;
    root.classList.remove(theme === 'dark' ? 'light' : 'dark');
    root.classList.add(theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  useEffect(() => {
    const root = window.document.documentElement;
    const colors = accentColorMap[accentColor];
    for (const [property, value] of Object.entries(colors)) {
        // FIX: Explicitly cast `value` to string to resolve TypeScript error. In some environments,
        // the value from `Object.entries` on an object with an index signature can be inferred as `unknown`.
        root.style.setProperty(property, value as string);
    }
    localStorage.setItem('accentColor', accentColor);
  }, [accentColor]);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, accentColor, setAccentColor }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeContextType => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};
