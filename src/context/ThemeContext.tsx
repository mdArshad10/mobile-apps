import React, { createContext, useContext, useState, useMemo } from 'react';
import { lightColors, darkColors, typography, rounded, spacing } from '@/styles';

interface ThemeContextType {
  isDarkMode: boolean;
  toggleTheme: () => void;
  theme: {
    colors: typeof lightColors;
    typography: typeof typography;
    rounded: typeof rounded;
    spacing: typeof spacing;
  };
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({ children }: { children: React.ReactNode }) => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleTheme = () => setIsDarkMode(prev => !prev);

  const theme = useMemo(() => ({
    colors: isDarkMode ? darkColors : lightColors,
    typography,
    rounded,
    spacing,
  }), [isDarkMode]);

  return (
    <ThemeContext.Provider value={{ isDarkMode, toggleTheme, theme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
};
