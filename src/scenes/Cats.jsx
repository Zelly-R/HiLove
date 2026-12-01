import { useState } from 'react';
import { AnimatePresence, motion, useAnimationControls } from 'framer-motion';
import { PawPrint } from 'lucide-react';
import Ambience from '../components/Ambience';
import Button from '../components/Button';
import Cat from '../components/Cat';
import { FlowerField } from '../components/Flower';

const CATS = [
  {
    id: 'black',
    label: 'Say hello to the black cat',
    message: 'Hi! I might look serious, but I know how much Mama loves you.',
  },
  {
    id: 'calico',
    label: 'Say hello to the white and orange cat',
    message: 'Meow! You deserve all the cuddles, kisses, and happiness in the world!',
  },
];

function CatButton({ cat, active, onPick }) {
  const controls = useAnimationControls();

  const pick = () => {
    onPick(cat.id);
    controls.start({ y: [0, -28, 0, -12, 0], rotate: [0, -4, 3, -2, 0], transition: { duration: 0.75, ease: 'easeOut' } });
  };

  return (
    <motion.button
      onClick={pick}
      aria-label={cat.label}
      aria-pressed={active}
      animate={controls}
      whileHover={{ y: -8, rotate: cat.id === 'black' ? -2 : 2 }}
      whileTap={{ scale: 0.93 }}
      className="relative w-[43vw] max-w-[240px] cursor-pointer rounded-3xl"
    >
      <Cat variant={cat.id} className="h-auto w-full" />
    </motion.button>
  );
}

export default function Cats({ onNext }) {
  const [active, setActive] = useState(null);
  const current = CATS.find((c) => c.id === active);

  return (
    <section
      className="relative flex min-h-[100svh] flex-col items-center overflow-clip px-4 pb-44 pt-14 text-center sm:pt-20"
      style={{ background: 'linear-gradient(180deg,#fbeaea 0%,#f5d3d6 50%,#e9b4bc 100%)' }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-10 top-0 h-72 w-72 rounded-full bg-white/50 blur-3xl" />
        <div className="absolute -right-10 top-1/2 h-72 w-72 rounded-full bg-[#e07a96]/25 blur-3xl" />
      </div>

      <Ambience tone="day" petals={14} fireflies={10} hearts={6} />
      <FlowerField count={8} minH={70} maxH={150} minSize={50} maxSize={80} seed={5} className="z-[6] h-[190px]" />

      <div className="relative z-10 flex w-full max-w-3xl flex-col items-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="font-display text-4xl italic text-burgundy sm:text-5xl"
        >
          Someone wants to say hello...
        </motion.h2>

        {/* shared speech bubble */}
        <div className="relative mt-8 flex min-h-[132px] w-full max-w-md items-center justify-center sm:min-h-[120px]">
          <AnimatePresence mode="wait">
            {current ? (
              <motion.div
                key={current.id}
                role="status"
                aria-live="polite"
                initial={{ opacity: 0, scale: 0.8, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="relative rounded-3xl border border-white/80 bg-white/65 px-6 py-4 shadow-[0_12px_40px_-12px_rgba(107,26,46,.45)] backdrop-blur-md"
              >
                <p className="font-hand text-[1.55rem] leading-snug text-burgundy-deep sm:text-[1.75rem]">{current.message}</p>
                <span
                  className="absolute -bottom-2 h-4 w-4 rotate-45 border-b border-r border-white/80 bg-white/80"
                  style={{ left: current.id === 'black' ? '24%' : '72%' }}
                />
              </motion.div>
            ) : (
              <motion.p
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.6, duration: 1 }}
                className="flex items-center gap-2 font-hand text-2xl text-burgundy/70"
              >
                <PawPrint size={22} /> tap a little one
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-4 flex w-full items-end justify-center gap-2 sm:gap-10">
          {CATS.map((cat) => (
            <CatButton key={cat.id} cat={cat} active={active === cat.id} onPick={setActive} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 1 }}
          className="mt-8 font-hand text-[1.7rem] text-burgundy sm:text-3xl"
        >
          Even our little babies know how special you are. 🐾
        </motion.p>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6, duration: 1 }} className="mt-8">
          <Button onClick={onNext}>Follow the glow</Button>
        </motion.div>
      </div>
    </section>
  );
}
