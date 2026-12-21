import { createContext, useContext } from 'react';

export const THEME_STORAGE_KEY = 'portfolio-theme';
export const THEMES = ['editorial', 'ocean'];

export const ThemeContext = createContext({
  theme: 'editorial',
  setTheme: () => {},
});

export const useTheme = () => useContext(ThemeContext);
