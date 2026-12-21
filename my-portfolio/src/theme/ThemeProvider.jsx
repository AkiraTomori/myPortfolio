import { useCallback, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { THEME_STORAGE_KEY, ThemeContext } from './themeContext';

const META_COLORS = { editorial: '#F5F7FA', ocean: '#071B33' };
// Butterfly favicon: blue body on the light theme, white body on the dark theme.
const FAVICONS = { editorial: '/blue.svg', ocean: '/white.svg' };

// index.html sets data-theme before the first paint, so React only has to read it back.
const readInitialTheme = () =>
  document.documentElement.dataset.theme === 'ocean' ? 'ocean' : 'editorial';

const applyTheme = (theme) => {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme === 'ocean' ? 'dark' : 'light';
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', META_COLORS[theme]);
  document.querySelector('link[rel="icon"]')?.setAttribute('href', FAVICONS[theme]);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode, blocked cookies); the theme still applies.
  }
};

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const ThemeProvider = ({ children }) => {
  const [theme, setThemeState] = useState(readInitialTheme);

  /**
   * Switch theme. `origin` is the viewport point the new theme floods out from
   * (the toggle's centre), used by the View Transitions reveal.
   */
  const setTheme = useCallback((next, origin) => {
    const root = document.documentElement;

    if (prefersReducedMotion()) {
      applyTheme(next);
      setThemeState(next);
      return;
    }

    if (typeof document.startViewTransition !== 'function') {
      // Fallback: cross-fade colours for a moment, then drop the transition rules again.
      root.classList.add('theme-fading');
      applyTheme(next);
      setThemeState(next);
      window.setTimeout(() => root.classList.remove('theme-fading'), 500);
      return;
    }

    const transition = document.startViewTransition(() => {
      applyTheme(next);
      flushSync(() => setThemeState(next));
    });

    transition.ready
      .then(() => {
        const x = origin?.x ?? window.innerWidth;
        const y = origin?.y ?? 0;
        const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        const toOcean = next === 'ocean';
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: toOcean ? 760 : 520,
            easing: toOcean ? 'cubic-bezier(0.65, 0, 0.35, 1)' : 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
      })
      .catch(() => {});
  }, []);

  const value = useMemo(() => ({ theme, setTheme }), [theme, setTheme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
};

export default ThemeProvider;
