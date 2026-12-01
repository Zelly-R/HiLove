// Hand-built SVG roses, each with a thin gold outline like gilded ink.

// dark -> light
const PALETTES = {
  red: ['#6e0f2b', '#951a3b', '#b8284a', '#d04a68', '#ec8196'],
  pink: ['#b45a72', '#cf7a90', '#e29aab', '#efb8c4', '#f9d9e0'],
  blush: ['#cf8672', '#e0a08e', '#ecbaa9', '#f4d1c4', '#fbe8df'],
};
const PALETTE_ORDER = ['red', 'pink', 'red', 'blush', 'pink', 'red'];
const GOLD = '#e6c777';

export function Rose({ size = 80, palette = 'red', className = '', style }) {
  const p = PALETTES[palette] ?? PALETTES.red;
  const outer = [0, 72, 144, 216, 288];
  const middle = [36, 108, 180, 252, 324];
  const inner = [0, 120, 240];

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      style={{ filter: 'drop-shadow(0 3px 4px rgba(40,5,15,.45))', ...style }}
      aria-hidden="true"
    >
      <circle cx="50" cy="50" r="30" fill={p[0]} />
      {outer.map((a) => (
        <g key={`o${a}`} transform={`rotate(${a} 50 50)`}>
          <ellipse cx="50" cy="27" rx="21" ry="25" fill={p[3]} stroke={GOLD} strokeWidth="0.9" strokeOpacity="0.75" />
          <path d="M36 17 Q50 8 64 17" fill="none" stroke={p[4]} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
        </g>
      ))}
      {middle.map((a) => (
        <ellipse
          key={`m${a}`}
          cx="50"
          cy="35"
          rx="15"
          ry="18"
          fill={p[2]}
          stroke={GOLD}
          strokeWidth="0.8"
          strokeOpacity="0.65"
          transform={`rotate(${a} 50 50)`}
        />
      ))}
      {inner.map((a) => (
        <ellipse
          key={`i${a}`}
          cx="50"
          cy="41"
          rx="10"
          ry="12"
          fill={p[1]}
          stroke={GOLD}
          strokeWidth="0.7"
          strokeOpacity="0.6"
          transform={`rotate(${a} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="7" fill={p[0]} />
      <path
        d="M50 50 m-4 0 a4 4 0 1 1 4 4 a7 7 0 1 1 -7 -7"
        fill="none"
        stroke={p[4]}
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.8"
      />
    </svg>
  );
}

// Deterministic "random" so the garden looks the same on every render.
const seeded = (n, seed) => {
  const x = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

/** A row of swaying roses on stems, anchored to the bottom of its parent. */
export function RoseField({
  count = 8,
  minH = 110,
  maxH = 220,
  minSize = 56,
  maxSize = 92,
  seed = 1,
  className = '',
  sway = true,
}) {
  const roses = Array.from({ length: count }, (_, i) => {
    const r1 = seeded(i + 1, seed);
    const r2 = seeded(i + 40, seed);
    const r3 = seeded(i + 80, seed);
    return {
      i,
      x: ((i + 0.5) / count) * 100 + (r1 - 0.5) * (100 / count) * 0.7,
      h: minH + r2 * (maxH - minH),
      size: minSize + r3 * (maxSize - minSize),
      palette: PALETTE_ORDER[(i + seed) % PALETTE_ORDER.length],
      delay: -r1 * 5,
      flip: r2 > 0.5 ? 1 : -1,
    };
  });

  return (
    <div className={`pointer-events-none absolute inset-x-0 bottom-0 ${className}`} aria-hidden="true">
      {roses.map((r) => (
        <div
          key={r.i}
          className={`absolute bottom-0 ${sway ? 'sway' : ''}`}
          style={{
            left: `${r.x}%`,
            width: r.size,
            height: r.h,
            marginLeft: -r.size / 2,
            animationDelay: `${r.delay}s`,
          }}
        >
          <div
            className="absolute bottom-0 left-1/2 w-[3px] -translate-x-1/2 rounded-full"
            style={{
              height: r.h - r.size / 2,
              background: 'linear-gradient(to top,#14301d,#3d6b3c)',
            }}
          />
          {[0.28, 0.48].map((pos, k) => (
            <span
              key={k}
              className="absolute"
              style={{
                left: '50%',
                bottom: `${pos * (r.h - r.size / 2)}px`,
                width: r.size * 0.42,
                height: r.size * 0.2,
                background: 'linear-gradient(135deg,#4d8a49,#1f4a2b)',
                borderRadius: '100% 0 100% 0',
                transformOrigin: k % 2 ? 'right center' : 'left center',
                transform:
                  k % 2
                    ? `translateX(-100%) scaleX(-1) rotate(${-24 * r.flip}deg)`
                    : `rotate(${-24 * r.flip}deg)`,
                opacity: 0.95,
              }}
            />
          ))}
          <Rose size={r.size} palette={r.palette} className="absolute left-0 top-0" />
        </div>
      ))}
    </div>
  );
}
