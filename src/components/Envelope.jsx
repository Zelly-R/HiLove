import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Flower } from './Flower';

const CREAM = '#f3e6cb';
const GOLD = '#d8b66a';

function SealFace() {
  return (
    <div
      className="absolute inset-0 flex items-center justify-center"
      style={{
        background: 'radial-gradient(circle at 35% 30%, #c23d5c 0%, #8f1f3b 45%, #5c0f24 100%)',
        borderRadius: '52% 48% 55% 45% / 48% 54% 46% 52%',
        boxShadow: 'inset 0 0 0 3px rgba(255,255,255,.08), inset 0 -4px 8px rgba(0,0,0,.35)',
      }}
    >
      <div className="flex h-[68%] w-[68%] items-center justify-center rounded-full border border-[#e6a6b4]/40">
        <Heart className="h-1/2 w-1/2" fill="#f0c6ce" color="#f0c6ce" strokeWidth={1.5} />
      </div>
    </div>
  );
}

function Leaves({ className, flip = 1 }) {
  return (
    <svg viewBox="0 0 120 90" className={className} style={{ transform: `scaleX(${flip})` }} aria-hidden="true">
      <g fill="#3c6a3d" stroke={GOLD} strokeWidth="0.7" strokeOpacity="0.7">
        <path d="M10 80 Q30 40 70 36 Q56 70 10 80Z" />
        <path d="M30 86 Q60 56 100 62 Q84 88 30 86Z" fill="#2b5231" />
        <path d="M40 40 Q50 14 78 8 Q72 34 40 40Z" fill="#4d7f48" />
      </g>
      {[[86, 30], [98, 38], [92, 50]].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="4" fill="#c4263f" stroke="#7c0f24" strokeWidth="0.6" />
      ))}
    </svg>
  );
}

/**
 * A cream envelope with a wax seal. `onOpened` fires once the flap is up and
 * the letter has slid out, so the page can swap to the full letter.
 */
export default function Envelope({ onOpened }) {
  const [phase, setPhase] = useState('closed'); // closed | breaking | opening
  const timers = useRef([]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const open = () => {
    if (phase !== 'closed') return;
    setPhase('breaking');
    timers.current.push(setTimeout(() => setPhase('opening'), 750));
    timers.current.push(setTimeout(() => onOpened?.(), 3300));
  };

  const opening = phase === 'opening';
  const broken = phase !== 'closed';

  return (
    <div className="flex flex-col items-center">
      <motion.div
        className="relative w-[min(88vw,420px)] aspect-[4/3] [perspective:1400px]"
        animate={phase === 'closed' ? { y: [0, -9, 0] } : { y: 0 }}
        transition={phase === 'closed' ? { duration: 4.5, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.6 }}
        style={{ filter: 'drop-shadow(0 25px 30px rgba(10,0,5,.55))' }}
      >
        {/* sparkles */}
        {Array.from({ length: 11 }, (_, i) => (
          <span
            key={i}
            className="twinkle ambient absolute rounded-full"
            style={{
              left: `${-8 + ((i * 37) % 116)}%`,
              top: `${-14 + ((i * 53) % 128)}%`,
              width: 5 + (i % 3) * 2,
              height: 5 + (i % 3) * 2,
              background: 'radial-gradient(circle,#fff6c9,rgba(255,224,138,0) 70%)',
              boxShadow: '0 0 10px 3px rgba(255,224,138,.55)',
              animationDelay: `${-i * 0.45}s`,
              animationDuration: `${2.4 + (i % 4) * 0.5}s`,
            }}
          />
        ))}

        {/* back of envelope */}
        <div className="absolute inset-0 rounded-[6px]" style={{ background: '#e8d6b4' }} />

        {/* the letter peeking out */}
        <motion.div
          className="paper absolute left-[7%] right-[7%] top-[6%] z-10 h-[84%] rounded-[3px]"
          animate={opening ? { y: '-46%' } : { y: '0%' }}
          transition={{ duration: 1.5, delay: 0.55, ease: [0.22, 0.8, 0.3, 1] }}
        >
          <div className="mx-auto mt-[14%] h-1.5 w-[55%] rounded bg-[#c9a77a]/40" />
          <div className="mx-auto mt-3 h-1.5 w-[70%] rounded bg-[#c9a77a]/30" />
          <div className="mx-auto mt-3 h-1.5 w-[45%] rounded bg-[#c9a77a]/30" />
        </motion.div>

        {/* front pockets */}
        <div className="absolute inset-0 z-20">
          <div
            className="absolute inset-0"
            style={{ clipPath: 'polygon(0 0, 50% 56%, 0 100%)', background: 'linear-gradient(100deg,#f1e2c4,#e7d4af)' }}
          />
          <div
            className="absolute inset-0"
            style={{ clipPath: 'polygon(100% 0, 50% 56%, 100% 100%)', background: 'linear-gradient(260deg,#f1e2c4,#e3cea6)' }}
          />
          <div
            className="absolute inset-0"
            style={{ clipPath: 'polygon(0 100%, 50% 44%, 100% 100%)', background: 'linear-gradient(180deg,#f8edd6,#efdfc0)' }}
          />
          <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M0 0 L200 168 L0 300 M400 0 L200 168 L400 300 M0 300 L200 132 L400 300" fill="none" stroke={GOLD} strokeWidth="1.2" opacity="0.65" />
            <rect x="8" y="8" width="384" height="284" rx="4" fill="none" stroke={GOLD} strokeWidth="0.8" strokeDasharray="2 5" opacity="0.5" />
          </svg>
          {/* painted flowers on the corners */}
          <Leaves className="absolute -bottom-1 -left-2 w-[34%]" />
          <Leaves className="absolute -bottom-1 -right-2 w-[34%]" flip={-1} />
          <Flower size={92} palette="coral" className="absolute -bottom-3 left-[2%] w-[27%]" style={{ height: 'auto' }} />
          <Flower size={74} palette="lavender" className="absolute -bottom-3 left-[22%] w-[19%]" style={{ height: 'auto' }} />
          <Flower size={92} palette="yellow" className="absolute -bottom-3 right-[2%] w-[27%]" style={{ height: 'auto' }} />
          <Flower size={74} palette="coral" className="absolute -bottom-2 right-[22%] w-[18%]" style={{ height: 'auto' }} />
        </div>

        {/* flap */}
        <motion.div
          className="absolute inset-0"
          style={{ transformOrigin: 'top center', clipPath: 'polygon(0 0, 100% 0, 50% 58%)' }}
          initial={false}
          animate={
            opening
              ? { rotateX: [0, 90, 180], zIndex: [30, 30, 5], backgroundColor: [CREAM, CREAM, '#e0cba3'] }
              : { rotateX: 0, zIndex: 30, backgroundColor: CREAM }
          }
          transition={{ duration: 0.95, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 400 300" className="absolute inset-0 h-full w-full" aria-hidden="true">
            <path d="M0 0 L400 0 L200 174Z" fill="none" stroke={GOLD} strokeWidth="1.6" opacity="0.75" />
            <path d="M40 8 L360 8 L200 150Z" fill="none" stroke={GOLD} strokeWidth="0.8" strokeDasharray="2 5" opacity="0.6" />
          </svg>
        </motion.div>

        {/* wax seal */}
        <div
          className="absolute left-1/2 top-[56%] z-40 aspect-square w-[17%] -translate-x-1/2 -translate-y-1/2"
          style={{ filter: 'drop-shadow(0 5px 6px rgba(40,5,15,.55))' }}
        >
          <motion.div
            className="absolute inset-0"
            style={{ clipPath: 'polygon(0 0, 56% 0, 44% 28%, 58% 55%, 46% 100%, 0 100%)' }}
            animate={broken ? { x: -34, y: 26, rotate: -32, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeIn' }}
          >
            <SealFace />
          </motion.div>
          <motion.div
            className="absolute inset-0"
            style={{ clipPath: 'polygon(56% 0, 100% 0, 100% 100%, 46% 100%, 58% 55%, 44% 28%)' }}
            animate={broken ? { x: 34, y: 30, rotate: 38, opacity: 0 } : { x: 0, y: 0, rotate: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: 'easeIn' }}
          >
            <SealFace />
          </motion.div>
        </div>
      </motion.div>

      <motion.div
        className="mt-12 flex flex-col items-center gap-7 text-center sm:mt-14"
        animate={{ opacity: broken ? 0 : 1, y: broken ? 12 : 0 }}
        transition={{ duration: 0.5 }}
      >
        <p className="text-glow max-w-md px-4 font-display text-3xl italic leading-snug text-cream sm:text-4xl">
          There&apos;s something I&apos;ve been wanting to tell you...
        </p>
        <button
          onClick={open}
          disabled={broken}
          className="glow-pulse relative overflow-hidden rounded-full border border-gold/70 bg-gradient-to-b from-[#a82f4d] to-burgundy px-8 py-4 font-display text-xl font-medium tracking-wide text-cream transition-transform hover:scale-105 active:scale-95 sm:px-10 sm:text-2xl"
        >
          <span className="shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
          <span className="relative">Open Your Letter 💌</span>
        </button>
      </motion.div>
    </div>
  );
}
