import Boundary from './Boundary';

const HEART = 'M0 4 C-7 -2 -9 -9 -4 -11 C-2 -11.8 0 -10 0 -8.5 C0 -10 2 -11.8 4 -11 C9 -9 7 -2 0 4Z';

function Bow({ x, y, color, dark, scale = 1, rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M0 0 L-17 -10 Q-21 0 -17 10Z" fill={color} />
      <path d="M0 0 L17 -10 Q21 0 17 10Z" fill={color} />
      <path d="M-13 -6 L-4 -1 M-13 6 L-4 1 M13 -6 L4 -1 M13 6 L4 1" stroke={dark} strokeWidth="1" opacity="0.5" />
      <circle r="4.5" fill={dark} />
    </g>
  );
}

const SKIN = {
  black: {
    fur: '#1c1517',
    fur2: '#2e2428',
    ear: '#e8a0b0',
    eye: '#f5a81c',
    pupil: '#0b0708',
    nose: '#e58fa3',
    line: '#0b0708',
    whisker: '#d9c6cb',
  },
  calico: {
    fur: '#fffaf1',
    fur2: '#eadbc3',
    orange: '#f0963a',
    ear: '#f7b6c2',
    eye: '#8cc063',
    pupil: '#2a1a12',
    nose: '#f08ca0',
    line: '#7a5a4a',
    whisker: '#cdb9a4',
  },
};

function CatArt({ variant, className }) {
  const b = variant === 'black';
  const c = SKIN[variant];
  const outline = b ? 'none' : c.fur2;
  const eyeRx = b ? 10 : 11;
  const eyeRy = b ? 11 : 12;

  const Eye = ({ cx, lid, delay }) => (
    <g>
      <ellipse cx={cx} cy="102" rx={eyeRx} ry={eyeRy} fill={c.eye} />
      <ellipse cx={cx} cy="102" rx={b ? 3.6 : 6.8} ry={b ? 8.6 : 8} fill={c.pupil} />
      <circle cx={cx - 3.5} cy="97.5" r="2.8" fill="#fff" />
      <circle cx={cx + 3.5} cy="107" r="1.4" fill="#fff" opacity="0.8" />
      <ellipse
        className="cat-lid"
        cx={cx}
        cy="102"
        rx={eyeRx + 1}
        ry={eyeRy + 1}
        fill={lid}
        style={{ transformOrigin: `${cx}px ${102 - eyeRy - 1}px`, animationDelay: `${delay}s` }}
      />
    </g>
  );

  return (
    <svg viewBox="0 0 200 232" className={className} role="img" aria-label={b ? 'A fluffy black cat' : 'A fluffy white and orange cat'}>
      <defs>
        <filter id={`fluff-${variant}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed={b ? 3 : 8} result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="4.5" />
        </filter>
        <clipPath id={`body-${variant}`}>
          <ellipse cx="100" cy="178" rx="54" ry="46" />
        </clipPath>
        <clipPath id={`head-${variant}`}>
          <ellipse cx="100" cy="102" rx="52" ry="45" />
        </clipPath>
      </defs>

      <ellipse cx="100" cy="227" rx="66" ry="7" fill="rgba(60,10,25,.28)" />

      {/* tail */}
      <g className="cat-tail" style={{ transformOrigin: '140px 200px' }}>
        <path
          d="M140 202 C192 208 202 150 172 126"
          fill="none"
          stroke={b ? c.fur : c.orange}
          strokeWidth="17"
          strokeLinecap="round"
          filter={`url(#fluff-${variant})`}
        />
        {!b && (
          <path
            d="M140 202 C192 208 202 150 172 126"
            pathLength="1"
            fill="none"
            stroke={c.fur}
            strokeWidth="17"
            strokeLinecap="round"
            strokeDasharray="0 0.84 0.16"
          />
        )}
      </g>

      {/* body */}
      <g className="cat-breathe">
        <g filter={`url(#fluff-${variant})`}>
          <ellipse cx="100" cy="178" rx="54" ry="46" fill={c.fur} stroke={outline} strokeWidth="2" />
          {!b && (
            <g clipPath={`url(#body-${variant})`}>
              <ellipse cx="64" cy="168" rx="30" ry="34" fill={c.orange} />
              <ellipse cx="150" cy="200" rx="16" ry="20" fill={c.orange} />
            </g>
          )}
          <ellipse cx="78" cy="218" rx="17" ry="11" fill={c.fur} stroke={outline} strokeWidth="2" />
          <ellipse cx="122" cy="218" rx="17" ry="11" fill={c.fur} stroke={outline} strokeWidth="2" />
        </g>
        <path d="M74 220 v-5 M82 221 v-5 M118 221 v-5 M126 220 v-5" stroke={b ? '#3a2d31' : c.fur2} strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* collar + charm / bow */}
      {b ? (
        <g>
          <path d="M60 143 Q100 166 140 143" fill="none" stroke="#7d1a33" strokeWidth="6" strokeLinecap="round" />
          <g transform="translate(100 163) scale(1.05)">
            <path d={HEART} fill="#e6c777" stroke="#b8943f" strokeWidth="0.8" />
          </g>
        </g>
      ) : (
        <Bow x={100} y={153} color="#f4a1b6" dark="#d9708f" scale={1.15} />
      )}

      {/* head */}
      <g transform={`rotate(${b ? -4 : 3} 100 150)`}>
        <g className="cat-head">
          <g filter={`url(#fluff-${variant})`}>
            {/* ears */}
            <g className="cat-ear" style={{ transformOrigin: '66px 78px' }}>
              <polygon points="50,84 54,32 94,62" fill={b ? c.fur : c.orange} stroke={b ? c.fur : c.orange} strokeWidth="7" strokeLinejoin="round" />
              <polygon points="60,76 61,46 83,62" fill={c.ear} />
            </g>
            <g>
              <polygon points="150,84 146,32 106,62" fill={c.fur} stroke={c.fur} strokeWidth="7" strokeLinejoin="round" />
              <polygon points="140,76 139,46 117,62" fill={c.ear} />
            </g>
            {/* head */}
            <ellipse cx="100" cy="102" rx="52" ry="45" fill={c.fur} stroke={outline} strokeWidth="2" />
            <circle cx="50" cy="114" r="11" fill={c.fur} />
            <circle cx="150" cy="114" r="11" fill={c.fur} />
            <circle cx="62" cy="138" r="9" fill={c.fur} />
            <circle cx="138" cy="138" r="9" fill={c.fur} />
            {!b && (
              <g clipPath={`url(#head-${variant})`}>
                <ellipse cx="62" cy="76" rx="38" ry="34" fill={c.orange} />
                <ellipse cx="140" cy="68" rx="14" ry="12" fill={c.orange} />
                <ellipse cx="100" cy="124" rx="24" ry="16" fill="#fffdf8" />
              </g>
            )}
            {b && <ellipse cx="100" cy="124" rx="22" ry="14" fill={c.fur2} />}
          </g>

          <Eye cx={78} lid={b ? c.fur : c.orange} delay={0} />
          <Eye cx={122} lid={c.fur} delay={0.04} />

          {!b && (
            <g opacity="0.4">
              <ellipse cx="58" cy="122" rx="9" ry="5" fill="#f58aa0" />
              <ellipse cx="142" cy="122" rx="9" ry="5" fill="#f58aa0" />
            </g>
          )}

          {/* nose + mouth */}
          <path d="M94 116 h12 l-6 7z" fill={c.nose} />
          <path
            d="M100 123 v3 M100 126 q-7 7 -14 2 M100 126 q7 7 14 2"
            fill="none"
            stroke={c.line}
            strokeWidth="1.8"
            strokeLinecap="round"
            opacity="0.7"
          />
          {!b && <path d="M103 130 q2 9 9 5 q0 -6 -9 -5z" fill="#f48fa5" stroke="#d9708f" strokeWidth="0.8" />}

          {/* whiskers */}
          <g stroke={c.whisker} strokeWidth="1.2" strokeLinecap="round" opacity="0.7">
            <path d="M70 122 L34 116 M70 127 L32 130 M70 132 L38 144" />
            <path d="M130 122 L166 116 M130 127 L168 130 M130 132 L162 144" />
          </g>

          {/* head accessory */}
          {b && <Bow x={72} y={62} color="#8f2a43" dark="#5a0f22" scale={0.9} rotate={-18} />}
        </g>
      </g>
    </svg>
  );
}

export default function Cat({ variant = 'black', className = '' }) {
  return (
    <Boundary fallback={<span className="text-7xl">{variant === 'black' ? '🐈‍⬛' : '🐱'}</span>}>
      <CatArt variant={variant} className={className} />
    </Boundary>
  );
}
