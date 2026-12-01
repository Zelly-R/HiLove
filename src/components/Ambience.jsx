import { useMemo } from 'react';
import { Heart } from 'lucide-react';
import Boundary from './Boundary';

const rand = (a, b) => a + Math.random() * (b - a);

const PETAL_COLORS = [
  'linear-gradient(135deg,#f9c4cf,#e07a96)',
  'linear-gradient(135deg,#f6a9ba,#c9456b)',
  'linear-gradient(135deg,#fbd9dc,#d98598)',
  'linear-gradient(135deg,#e8788f,#9b1b3b)',
];
const HEART_COLORS = ['#f4a3b5', '#e0607e', '#f9cfd6', '#d8b66a'];

/**
 * Falling petals, drifting fireflies and rising hearts.
 * Negative delays make the screen feel alive from the very first frame.
 */
function AmbienceInner({ tone = 'night', petals = 20, fireflies = 14, hearts = 7 }) {
  const items = useMemo(
    () => ({
      petals: Array.from({ length: petals }, (_, i) => ({
        id: i,
        left: rand(0, 100),
        size: rand(10, 20),
        dur: rand(12, 22),
        delay: -rand(0, 22),
        drift: rand(-140, 140),
        spin: rand(360, 900),
        flutter: rand(2.5, 4.5),
        bg: PETAL_COLORS[i % PETAL_COLORS.length],
      })),
      fireflies: Array.from({ length: fireflies }, (_, i) => ({
        id: i,
        left: rand(2, 98),
        top: rand(10, 92),
        size: rand(3, 6),
        fx: rand(-70, 70),
        fy: rand(-70, 40),
        dur: rand(6, 12),
        delay: -rand(0, 12),
      })),
      hearts: Array.from({ length: hearts }, (_, i) => ({
        id: i,
        left: rand(4, 96),
        size: rand(12, 26),
        dur: rand(10, 18),
        delay: -rand(0, 18),
        sway: rand(-40, 40),
        color: HEART_COLORS[i % HEART_COLORS.length],
      })),
    }),
    [petals, fireflies, hearts],
  );

  const glow =
    tone === 'night'
      ? 'radial-gradient(circle,#fff6c9 0%,#ffe08a 45%,rgba(255,224,138,0) 70%)'
      : 'radial-gradient(circle,#fff 0%,#f6d98a 50%,rgba(246,217,138,0) 70%)';

  return (
    <div aria-hidden="true" className="ambient pointer-events-none absolute inset-0 z-[5] overflow-clip">
      {items.petals.map((p) => (
        <div
          key={`p${p.id}`}
          className="petal"
          style={{
            left: `${p.left}%`,
            animationDuration: `${p.dur}s`,
            animationDelay: `${p.delay}s`,
            '--drift': `${p.drift}px`,
            '--spin': `${p.spin}deg`,
          }}
        >
          <span
            style={{
              width: p.size,
              height: p.size * 1.2,
              background: p.bg,
              animationDuration: `${p.flutter}s`,
            }}
          />
        </div>
      ))}

      {items.fireflies.map((f) => (
        <span
          key={`f${f.id}`}
          className="firefly"
          style={{
            left: `${f.left}%`,
            top: `${f.top}%`,
            width: f.size * 3,
            height: f.size * 3,
            background: glow,
            filter: 'blur(0.4px)',
            animationDuration: `${f.dur}s`,
            animationDelay: `${f.delay}s`,
            '--fx': `${f.fx}px`,
            '--fy': `${f.fy}px`,
          }}
        />
      ))}

      {items.hearts.map((h) => (
        <span
          key={`h${h.id}`}
          className="heart-rise"
          style={{
            left: `${h.left}%`,
            animationDuration: `${h.dur}s`,
            animationDelay: `${h.delay}s`,
            '--sway': `${h.sway}px`,
          }}
        >
          <Heart size={h.size} fill={h.color} color={h.color} strokeWidth={1} style={{ opacity: 0.8 }} />
        </span>
      ))}
    </div>
  );
}

export default function Ambience(props) {
  return (
    <Boundary>
      <AmbienceInner {...props} />
    </Boundary>
  );
}
