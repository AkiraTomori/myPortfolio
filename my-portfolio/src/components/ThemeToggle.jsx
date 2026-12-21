import { useState } from 'react';
import { useTheme } from '../theme/themeContext';
import { SunIcon, WaveIcon } from './Icons';

// Angle (deg) and reach (px) of each splash droplet: a crown biased upward.
const DROPS = [
  [-165, 22], [-135, 27], [-110, 21], [-85, 29], [-60, 22], [-30, 26], [5, 20], [175, 19],
];

/**
 * Editorial ⇄ Ocean switch. A native button with role="switch", so Space/Enter work
 * and screen readers announce the on/off state. Effects only play after a user flip.
 */
const ThemeToggle = ({ className = '' }) => {
  const { theme, setTheme } = useTheme();
  const isOcean = theme === 'ocean';
  // `n` re-keys the effects layer so its one-shot animations restart on every flip.
  const [flip, setFlip] = useState({ dir: null, n: 0 });

  const handleClick = (event) => {
    const next = isOcean ? 'editorial' : 'ocean';
    setFlip((current) => ({ dir: next === 'ocean' ? 'on' : 'off', n: current.n + 1 }));
    const rect = event.currentTarget.getBoundingClientRect();
    setTheme(next, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isOcean}
      aria-label="Anime ocean theme"
      title={isOcean ? 'Switch to the Editorial theme' : 'Switch to the Anime / Ocean theme'}
      data-flip={flip.dir ?? undefined}
      onClick={handleClick}
      className={`theme-toggle ${className}`}
    >
      <SunIcon className="tt-icon tt-icon-sun" />
      <WaveIcon className="tt-icon tt-icon-wave" />

      {flip.dir && (
        <span key={flip.n} className="tt-fx" data-dir={flip.dir} aria-hidden="true">
          <span className="tt-smear" />
          {flip.dir === 'on' && (
            <span className="tt-splash">
              <span className="tt-ring" />
              <span className="tt-ring" />
              {DROPS.map(([angle, reach]) => (
                <span key={angle} className="tt-drop" style={{ '--a': `${angle}deg`, '--r': `${reach}px` }} />
              ))}
              <span className="tt-glint" />
            </span>
          )}
        </span>
      )}

      <span className="tt-knob" aria-hidden="true">
        {isOcean ? <WaveIcon strokeWidth={2.6} /> : <SunIcon strokeWidth={2.4} />}
      </span>
    </button>
  );
};

export default ThemeToggle;
