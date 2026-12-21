// Ambient light and drifting particles for the Ocean theme. Purely decorative.
// Values are fixed (not random) so renders stay pure and the layout is stable.
const PARTICLES = [
  { x: '6%', s: 3, d: 19, delay: -2, drift: '18px' },
  { x: '14%', s: 2, d: 24, delay: -11, drift: '-12px' },
  { x: '23%', s: 4, d: 21, delay: -6, drift: '24px' },
  { x: '31%', s: 2, d: 27, delay: -17, drift: '10px' },
  { x: '42%', s: 3, d: 22, delay: -3, drift: '-20px' },
  { x: '51%', s: 2, d: 26, delay: -14, drift: '16px' },
  { x: '60%', s: 3, d: 20, delay: -9, drift: '-14px' },
  { x: '68%', s: 2, d: 25, delay: -20, drift: '22px' },
  { x: '76%', s: 4, d: 23, delay: -5, drift: '-18px' },
  { x: '84%', s: 2, d: 28, delay: -15, drift: '12px' },
  { x: '91%', s: 3, d: 21, delay: -8, drift: '-10px' },
  { x: '97%', s: 2, d: 26, delay: -1, drift: '14px' },
];

const RAYS = [
  { left: '12%', delay: '0s' },
  { left: '38%', delay: '-4s' },
  { left: '71%', delay: '-7s' },
];

const OceanAmbience = () => (
  <div className="ambience" aria-hidden="true">
    {RAYS.map((ray) => (
      <span key={ray.left} className="ambience-ray" style={{ left: ray.left, animationDelay: ray.delay }} />
    ))}
    {PARTICLES.map((p) => (
      <span
        key={p.x}
        className="ambience-particle"
        style={{ '--x': p.x, '--s': `${p.s}px`, '--d': `${p.d}s`, '--delay': `${p.delay}s`, '--drift': p.drift }}
      />
    ))}
  </div>
);

export default OceanAmbience;
