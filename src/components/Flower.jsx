// Hand-built SVG daisies in a mix of colors.

// petal = front petals, shade = back petals / outline, center / ring = the middle
const PALETTES = {
  white: { petal: '#fffdf7', shade: '#e4d9c6', center: '#f4c430', ring: '#c98a12' },
  yellow: { petal: '#ffe46b', shade: '#e6b41f', center: '#c9731a', ring: '#8f4a0e' },
  pink: { petal: '#fbb9cc', shade: '#e07a9e', center: '#f7cb4a', ring: '#c98a12' },
  lavender: { petal: '#d4bdf5', shade: '#9b7ed0', center: '#f7d65a', ring: '#c98a12' },
  coral: { petal: '#ffa28c', shade: '#e0644c', center: '#ffd166', ring: '#c9701a' },
  peach: { petal: '#ffd7b8', shade: '#eba273', center: '#f2b632', ring: '#b8741a' },
  blue: { petal: '#bcdcff', shade: '#6fa8e6', center: '#ffd75e', ring: '#c98a12' },
};
const ORDER = ['white', 'yellow', 'pink', 'lavender', 'coral', 'white', 'peach', 'blue', 'yellow', 'lavender'];

const PETALS = 14;
const angles = Array.from({ length: PETALS }, (_, i) => (i * 360) / PETALS);
const dots = [
  [46, 47], [53, 46], [50, 52], [45, 54], [55, 53], [50, 44], [58, 49], [42, 50],
];

export function Flower({ size = 80, palette = 'white', className = '', style }) {
  const p = PALETTES[palette] ?? PALETTES.white;

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={{ filter: 'drop-shadow(0 3px 4px rgba(40,5,15,.4))', ...style }}
      aria-hidden="true"
    >
      {/* back ring of petals */}
      {angles.map((a) => (
        <ellipse key={`b${a}`} cx="50" cy="21" rx="6.8" ry="20" fill={p.shade} transform={`rotate(${a + 360 / PETALS / 2} 50 50)`} />
      ))}
      {/* front ring of petals */}
      {angles.map((a) => (
        <g key={`f${a}`} transform={`rotate(${a} 50 50)`}>
          <ellipse cx="50" cy="22" rx="6.4" ry="19" fill={p.petal} stroke={p.shade} strokeWidth="0.7" strokeOpacity="0.8" />
          <path d="M50 8 L50 30" stroke={p.shade} strokeWidth="0.6" strokeOpacity="0.45" strokeLinecap="round" />
        </g>
      ))}
      {/* center */}
      <circle cx="50" cy="50" r="13.5" fill={p.ring} />
      <circle cx="50" cy="50" r="11.5" fill={p.center} />
      {dots.map(([x, y]) => (
        <circle key={`${x}-${y}`} cx={x} cy={y} r="1.3" fill={p.ring} opacity="0.55" />
      ))}
      <circle cx="46" cy="45" r="3" fill="#fff" opacity="0.35" />
    </svg>
  );
}

// Deterministic "random" so the garden looks the same on every render.
const seeded = (n, seed) => {
  const x = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** A row of swaying daisies on stems, anchored to the bottom of its parent. */
export function FlowerField({
  count = 8,
  minH = 110,
  maxH = 220,
  minSize = 56,
  maxSize = 92,
  seed = 1,
  className = '',
  sway = true,
}) {
  const flowers = Array.from({ length: count }, (_, i) => {
    const r1 = seeded(i + 1, seed);
    const r2 = seeded(i + 40, seed);
    const r3 = seeded(i + 80, seed);
    return {
      i,
      x: ((i + 0.5) / count) * 100 + (r1 - 0.5) * (100 / count) * 0.7,
      h: minH + r2 * (maxH - minH),
      size: minSize + r3 * (maxSize - minSize),
      palette: ORDER[(i + seed) % ORDER.length],
      delay: -r1 * 5,
      flip: r2 > 0.5 ? 1 : -1,
      spin: Math.round((r3 - 0.5) * 40),
    };
  });

  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`} aria-hidden="true">
      {flowers.map((f) => (
        <div
          key={f.i}
          className={`absolute bottom-0 ${sway ? 'sway' : ''}`}
          style={{
            left: `${f.x}%`,
            width: f.size,
            height: f.h,
            marginLeft: -f.size / 2,
            animationDelay: `${f.delay}s`,
          }}
        >
          <div
            className="absolute bottom-0 left-1/2 w-[3px] -translate-x-1/2 rounded-full"
            style={{
              height: f.h - f.size / 2,
              background: 'linear-gradient(to top,#14301d,#4a7d44)',
            }}
          />
          {[0.28, 0.48].map((pos, k) => (
            <span
              key={k}
              className="absolute"
              style={{
                left: '50%',
                bottom: `${pos * (f.h - f.size / 2)}px`,
                width: f.size * 0.42,
                height: f.size * 0.2,
                background: 'linear-gradient(135deg,#58964f,#24552f)',
                borderRadius: '100% 0 100% 0',
                transformOrigin: k % 2 ? 'right center' : 'left center',
                transform:
                  k % 2
                    ? `translateX(-100%) scaleX(-1) rotate(${-24 * f.flip}deg)`
                    : `rotate(${-24 * f.flip}deg)`,
                opacity: 0.95,
              }}
            />
          ))}
          <Flower size={f.size} palette={f.palette} className="absolute left-0 top-0" style={{ transform: `rotate(${f.spin}deg)` }} />
        </div>
      ))}
    </div>
  );
}
