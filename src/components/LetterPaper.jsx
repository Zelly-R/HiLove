import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Flower } from './Flower';
import { LETTER } from '../data/letter';

const style = {
  greeting: 'font-hand text-[2.3rem] sm:text-[2.8rem] font-semibold text-burgundy leading-tight mb-5',
  p: 'font-hand text-[1.55rem] sm:text-[1.8rem] leading-[1.55] text-[#4a2a2f]',
  sign: 'font-hand text-[2rem] sm:text-[2.4rem] font-semibold text-burgundy leading-snug',
};

// One page per paragraph. The greeting rides along with the first paragraph
// and the two closing lines share the last page.
function buildPages() {
  const pages = [];
  LETTER.forEach((b) => {
    const last = pages[pages.length - 1];
    if (last && last[0].kind === 'greeting' && last.length === 1) last.push(b);
    else if (last && last[0].kind === 'sign' && b.kind === 'sign') last.push(b);
    else pages.push([b]);
  });
  return pages;
}
const PAGES = buildPages();

// Pages turn like paper: the old one swings away from its left edge.
const variants = {
  enter: (dir) => (dir > 0 ? { rotateY: 0, opacity: 1, zIndex: 1 } : { rotateY: -105, opacity: 1, zIndex: 3 }),
  center: { rotateY: 0, opacity: 1, zIndex: 2, transition: { duration: 0.95, ease: [0.45, 0.05, 0.25, 1] } },
  exit: (dir) =>
    dir > 0
      ? {
          rotateY: -105,
          opacity: 0,
          zIndex: 3,
          transition: { duration: 0.95, ease: [0.45, 0.05, 0.25, 1], opacity: { duration: 0.15, delay: 0.8 } },
        }
      : { opacity: 0, zIndex: 1, transition: { duration: 0.6 } },
};

export default function LetterPaper({ children }) {
  const [[index, dir], setPage] = useState([0, 1]);
  const last = index === PAGES.length - 1;

  const turn = useCallback((d) => {
    setPage(([i]) => {
      const next = Math.min(PAGES.length - 1, Math.max(0, i + d));
      return next === i ? [i, d] : [next, d];
    });
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        turn(1);
      }
      if (e.key === 'ArrowLeft') turn(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [turn]);

  const page = PAGES[index];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 0.8, 0.3, 1] }}
      className="relative w-[min(94vw,640px)]"
    >
      <div className="grid [perspective:2200px]">
        <AnimatePresence initial={false} custom={dir}>
          <motion.div
            key={index}
            custom={dir}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            style={{ transformOrigin: 'left center', backfaceVisibility: 'hidden' }}
            className="paper relative col-start-1 row-start-1 min-h-[24rem] rounded-[6px] sm:min-h-[26rem]"
            aria-live="polite"
          >
            <div className="pointer-events-none absolute inset-2 rounded-[3px] border border-gold/50" />
            <Flower size={70} palette="lavender" className="pointer-events-none absolute -right-3 -top-4 rotate-12 opacity-90" />
            <Flower size={46} palette="coral" className="pointer-events-none absolute -left-3 -top-3 -rotate-12 opacity-90" />

            <div className="paper-scroll flex max-h-[62svh] min-h-[24rem] flex-col justify-center overflow-y-auto px-8 pb-14 pt-14 sm:min-h-[26rem] sm:px-14">
              {page.map((b, i) => (
                <p key={i} className={style[b.kind]}>
                  {b.text}
                </p>
              ))}
            </div>

            <span className="pointer-events-none absolute inset-x-0 bottom-4 text-center font-display text-sm italic tracking-wide text-burgundy/50">
              {index + 1} / {PAGES.length}
            </span>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-7 flex min-h-[3.5rem] items-center justify-center gap-4">
        <button
          onClick={() => turn(-1)}
          disabled={index === 0}
          aria-label="Previous page"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-white/5 text-cream backdrop-blur-md transition hover:bg-white/10 disabled:pointer-events-none disabled:opacity-25"
        >
          <ChevronLeft size={22} />
        </button>

        {last ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9, duration: 0.8 }}>
            {children}
          </motion.div>
        ) : (
          <button
            onClick={() => turn(1)}
            className="glow-pulse relative flex items-center gap-2 overflow-hidden rounded-full border border-gold/70 bg-gradient-to-b from-[#a82f4d] to-burgundy px-8 py-3 font-display text-xl tracking-wide text-cream transition-transform hover:scale-105 active:scale-95"
          >
            <span className="shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
            <span className="relative">Turn the page</span>
            <ChevronRight size={20} className="relative" />
          </button>
        )}

        <button
          onClick={() => turn(1)}
          disabled={last}
          aria-label="Next page"
          className="flex h-12 w-12 items-center justify-center rounded-full border border-gold/40 bg-white/5 text-cream backdrop-blur-md transition hover:bg-white/10 disabled:pointer-events-none disabled:opacity-25"
        >
          <ChevronRight size={22} />
        </button>
      </div>
    </motion.div>
  );
}
