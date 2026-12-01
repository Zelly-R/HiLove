import { useEffect, useMemo, useState } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { Heart } from 'lucide-react';
import Button from './Button';
import Cat from './Cat';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

function sizes() {
  const vw = typeof window === 'undefined' ? 1000 : window.innerWidth;
  return { small: Math.min(vw * 0.34, 190), big: Math.min(vw * 0.44, 320) };
}

function NameTag({ children }) {
  return (
    <span className="-mt-1 rounded-full border border-gold/50 bg-white/5 px-4 py-0.5 font-hand text-2xl text-cream sm:text-3xl">
      {children}
    </span>
  );
}

/**
 * The 20,000-kiss surprise: the two cats hop, dance, lean in together,
 * grow bigger and tell her they love her.
 */
export default function Milestone({ onReplay, onClose }) {
  const nighty = useAnimationControls();
  const moonie = useAnimationControls();
  const [grown, setGrown] = useState(false);
  const [love, setLove] = useState(false);
  const [ready, setReady] = useState(false);
  const { small, big } = useMemo(sizes, []);

  useEffect(() => {
    let dead = false;
    const both = (a, b) => Promise.all([nighty.start(a), moonie.start(b)]);

    (async () => {
      await wait(1400);
      if (dead) return;
      // 1. hop hop
      await both(
        { y: [0, -38, 0, -38, 0], transition: { duration: 1.5, ease: 'easeOut' } },
        { y: [0, -38, 0, -38, 0], transition: { duration: 1.5, ease: 'easeOut', delay: 0.18 } },
      );
      if (dead) return;
      // 2. little wiggle dance
      await both(
        { rotate: [0, -9, 9, -9, 9, 0], transition: { duration: 1.3 } },
        { rotate: [0, 9, -9, 9, -9, 0], transition: { duration: 1.3 } },
      );
      if (dead) return;
      // 3. lean together and grow
      setGrown(true);
      await both(
        { x: 10, rotate: 4, transition: { type: 'spring', stiffness: 90, damping: 12 } },
        { x: -10, rotate: -4, transition: { type: 'spring', stiffness: 90, damping: 12 } },
      );
      await wait(500);
      if (dead) return;
      setLove(true);
      await wait(1400);
      if (!dead) setReady(true);
    })();

    return () => {
      dead = true;
    };
  }, [nighty, moonie]);

  const cats = [
    { variant: 'black', name: 'Nighty', controls: nighty },
    { variant: 'calico', name: 'Moonie', controls: moonie },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[60] flex overflow-y-auto px-4 py-8"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      role="dialog"
      aria-label="Twenty thousand kisses"
    >
      <div className="absolute inset-0 bg-burgundy-deep/80 backdrop-blur-sm" />

      <div className="relative m-auto flex w-full max-w-3xl flex-col items-center text-center">
        <motion.p
          initial={{ scale: 0.3, rotate: -6, opacity: 0 }}
          animate={{ scale: [0.3, 1.12, 1], rotate: [-6, 2, 0], opacity: 1 }}
          transition={{ duration: 0.9, times: [0, 0.6, 1] }}
          className="bg-gradient-to-b from-[#fff2d0] via-[#f9c4cf] to-[#ec6f8f] bg-clip-text font-display text-[2.7rem] font-semibold italic leading-[1.05] text-transparent sm:text-7xl"
          style={{ filter: 'drop-shadow(0 0 26px rgba(255,110,150,.65))' }}
        >
          ANG DAMI NA PONG KISS WAAA!
        </motion.p>

        {/* the cats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.9 }}
          className="relative mt-8 flex w-full items-end justify-center gap-1"
        >
          {cats.map((c) => (
            <motion.div
              key={c.name}
              initial={false}
              animate={{ width: grown ? big : small }}
              transition={{ type: 'spring', stiffness: 70, damping: 14 }}
              className="flex flex-col items-center"
            >
              <motion.div animate={c.controls} className="w-full">
                <Cat variant={c.variant} className="h-auto w-full" />
              </motion.div>
              <NameTag>{c.name}</NameTag>
            </motion.div>
          ))}

          {/* hearts floating up once they say it */}
          {love &&
            Array.from({ length: 10 }, (_, i) => (
              <motion.span
                key={i}
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1/3 text-[#f4a3b5]"
                style={{ left: `${8 + i * 9}%` }}
                initial={{ opacity: 0, y: 0, scale: 0.6 }}
                animate={{ opacity: [0, 1, 0], y: -150 - (i % 3) * 40, scale: [0.6, 1.1, 0.9] }}
                transition={{ duration: 2.6, delay: i * 0.22, repeat: Infinity, ease: 'easeOut' }}
              >
                <Heart size={18 + (i % 3) * 6} fill="currentColor" strokeWidth={1} />
              </motion.span>
            ))}
        </motion.div>

        {/* what they say */}
        <div className="mt-6 flex min-h-[7.5rem] flex-col items-center justify-center sm:min-h-[9rem]">
          {love && (
            <>
              <motion.p
                initial={{ scale: 0.4, opacity: 0, y: 20 }}
                animate={{ scale: [0.4, 1.15, 1], opacity: 1, y: 0 }}
                transition={{ duration: 0.8, times: [0, 0.6, 1] }}
                className="font-hand text-[3rem] font-semibold leading-none text-[#fde0e6] sm:text-7xl"
                style={{ textShadow: '0 0 28px rgba(255,120,160,.7)' }}
              >
                I love you mommy!!
              </motion.p>
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-3 font-display text-lg italic text-gold sm:text-xl"
              >
                with love, Nighty &amp; Moonie
              </motion.p>
            </>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={ready ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.9 }}
          style={{ pointerEvents: ready ? 'auto' : 'none' }}
          className="mt-6 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button onClick={onReplay}>Read the message again</Button>
          <Button variant="ghost" onClick={onClose}>
            Keep sending kisses
          </Button>
        </motion.div>
      </div>
    </motion.div>
  );
}
