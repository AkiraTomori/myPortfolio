// One drawing, two readings: a blueprint line study in the Editorial theme,
// a flat cel-shaded sea and sky in the Ocean theme. Every colour is a CSS variable.

const W = 480;
const H = 420;

// A smooth wave band from x = -60 to 540 (wider than the frame, so it can drift).
const wavePath = (y, amp, period) => {
  let d = `M-60 ${y} Q${-60 + period / 4} ${y - amp} ${-60 + period / 2} ${y}`;
  for (let x = -60 + period / 2; x < W + 60; x += period / 2) d += ` T${x + period / 2} ${y}`;
  return `${d} V${H} H-60 Z`;
};

const star = (cx, cy, s) =>
  `M${cx} ${cy - s} Q${cx} ${cy} ${cx + s} ${cy} Q${cx} ${cy} ${cx} ${cy + s} Q${cx} ${cy} ${cx - s} ${cy} Q${cx} ${cy} ${cx} ${cy - s} Z`;

const WAVES = [
  { className: 'art-wave art-wave-1', d: wavePath(286, 9, 120), fill: 'var(--art-wave-1)' },
  { className: 'art-wave art-wave-2', d: wavePath(326, 11, 150), fill: 'var(--art-wave-2)' },
  { className: 'art-wave art-wave-3', d: wavePath(372, 8, 110), fill: 'var(--art-wave-3)' },
];

const stroke = { stroke: 'var(--art-stroke)', strokeOpacity: 'var(--art-stroke-opacity)', strokeWidth: 1.25 };

const HeroArt = () => (
  <figure className="relative m-0" aria-hidden="true">
    <div className="relative overflow-hidden rounded-xl border border-line bg-[color:var(--art-bg)] shadow-[var(--shadow)]">
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="presentation">
        <defs>
          <linearGradient id="art-sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: 'var(--art-sky-top)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--art-sky-bottom)' }} />
          </linearGradient>
          <radialGradient id="art-glow">
            <stop offset="0%" style={{ stopColor: 'var(--art-sun-glow)' }} />
            <stop offset="100%" style={{ stopColor: 'var(--art-sun-glow)', stopOpacity: 0 }} />
          </radialGradient>
          <pattern id="art-grid" width="24" height="24" patternUnits="userSpaceOnUse">
            <path d="M24 0H0V24" fill="none" style={{ stroke: 'var(--art-grid)' }} />
          </pattern>
        </defs>

        <rect width={W} height={H} fill="url(#art-sky)" />
        <rect width={W} height={H} fill="url(#art-grid)" />

        {/* Sun with a hard-edged shadow band and highlight */}
        <circle cx="304" cy="168" r="130" fill="url(#art-glow)" />
        <circle cx="304" cy="168" r="82" style={{ fill: 'var(--art-sun)', ...stroke }} />
        <path d="M222 168 A82 82 0 0 0 304 250 A106 106 0 0 1 222 168 Z" style={{ fill: 'var(--art-sun-shade)' }} />
        <ellipse cx="334" cy="130" rx="18" ry="9" transform="rotate(-30 334 130)" style={{ fill: 'var(--art-sun-hi)' }} />

        {/* Cel-shaded cloud */}
        <g>
          <path
            d="M46 150 a22 22 0 0 1 30 -26 a30 30 0 0 1 56 4 a22 22 0 0 1 26 22 Z"
            style={{ fill: 'var(--art-cloud)', ...stroke }}
          />
          <path d="M60 150 a40 14 0 0 0 98 0 Z" style={{ fill: 'var(--art-cloud-shade)' }} />
        </g>

        {/* Horizon */}
        <line x1="0" y1="270" x2={W} y2="270" style={stroke} strokeDasharray="2 6" />

        {WAVES.map((wave) => (
          <path key={wave.className} className={wave.className} d={wave.d} style={{ fill: wave.fill, ...stroke }} />
        ))}

        {/* Sunlight glinting on the water */}
        <g strokeLinecap="round" strokeWidth="3" style={{ stroke: 'var(--art-glint)' }}>
          <line x1="268" y1="298" x2="340" y2="298" />
          <line x1="282" y1="310" x2="326" y2="310" />
          <line x1="294" y1="322" x2="314" y2="322" />
        </g>

        {/* Sparkles */}
        <path className="art-spark" d={star(118, 74, 9)} style={{ fill: 'var(--art-spark)' }} />
        <path className="art-spark" d={star(420, 62, 7)} style={{ fill: 'var(--art-spark)' }} />
        <path className="art-spark" d={star(196, 214, 6)} style={{ fill: 'var(--art-spark)' }} />
      </svg>

      <span className="absolute left-4 top-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-ink-soft">
        Fig. 01 · Horizon
      </span>
    </div>
  </figure>
);

export default HeroArt;
