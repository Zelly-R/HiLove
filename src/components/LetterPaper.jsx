import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Rose } from './Rose';
import { LETTER } from '../data/letter';

const block = {
  greeting: 'font-hand text-[2.3rem] sm:text-[2.8rem] font-semibold text-burgundy leading-tight mb-5',
  p: 'font-hand text-[1.5rem] sm:text-[1.7rem] leading-[1.55] text-[#4a2a2f] mb-5',
  sign: 'font-hand text-[1.9rem] sm:text-[2.2rem] font-semibold text-burgundy leading-snug',
};

/** The letter itself. Paragraphs fade in one by one; the page scrolls along until the reader takes over. */
export default function LetterPaper({ children }) {
  const [shown, setShown] = useState(1);
  const follow = useRef(true);
  const box = useRef(null);
  const done = shown >= LETTER.length;

  useEffect(() => {
    if (done) return undefined;
    const len = LETTER[shown - 1].text.length;
    const t = setTimeout(() => setShown((s) => s + 1), 1000 + Math.min(len * 15, 3400));
    return () => clearTimeout(t);
  }, [shown, done]);

  useEffect(() => {
    if (!follow.current || !box.current) return undefined;
    const t = setTimeout(() => box.current?.scrollTo({ top: box.current.scrollHeight, behavior: 'smooth' }), 120);
    return () => clearTimeout(t);
  }, [shown]);

  const stopFollowing = () => {
    follow.current = false;
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85, y: 50 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 1.1, ease: [0.22, 0.8, 0.3, 1] }}
      className="relative w-[min(94vw,640px)]"
    >
      <div className="paper relative rounded-[6px]">
        <div className="pointer-events-none absolute inset-2 rounded-[3px] border border-gold/50" />
        <Rose size={70} palette="pink" className="pointer-events-none absolute -right-3 -top-4 rotate-12 opacity-90" />
        <Rose size={46} palette="red" className="pointer-events-none absolute -left-3 -top-3 -rotate-12 opacity-90" />

        {!done && (
          <button
            onClick={() => {
              stopFollowing();
              setShown(LETTER.length);
            }}
            className="absolute bottom-3 right-6 z-10 font-display text-base italic text-burgundy/70 underline-offset-4 hover:text-burgundy hover:underline"
          >
            show it all
          </button>
        )}

        <div
          ref={box}
          onWheel={stopFollowing}
          onTouchStart={stopFollowing}
          className="paper-scroll max-h-[66svh] overflow-y-auto px-7 pb-10 pt-12 sm:px-14 sm:pt-14"
          tabIndex={0}
          aria-label="Your letter"
        >
          {LETTER.slice(0, shown).map((b, i) => (
            <motion.p
              key={i}
              className={block[b.kind]}
              initial={{ opacity: 0, y: 14, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
            >
              {b.text}
            </motion.p>
          ))}
        </div>

        <div className="pointer-events-none absolute inset-x-5 bottom-2 h-10 rounded-b bg-gradient-to-t from-[#fbf3e3] to-transparent" />
      </div>

      <motion.div
        className="mt-8 flex justify-center"
        initial={{ opacity: 0, y: 12 }}
        animate={done ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.9, delay: done ? 1.2 : 0 }}
        style={{ pointerEvents: done ? 'auto' : 'none' }}
      >
        {children}
      </motion.div>
    </motion.div>
  );
}
