import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Ambience from '../components/Ambience';
import Button from '../components/Button';
import Envelope from '../components/Envelope';
import LetterPaper from '../components/LetterPaper';
import { FlowerField } from '../components/Flower';

export default function Letter({ onNext }) {
  const [opened, setOpened] = useState(false);

  return (
    <section
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-clip px-4 py-14"
      style={{ background: 'radial-gradient(ellipse at 50% 40%, #6e1a32 0%, #3a0d1a 55%, #1d060d 100%)' }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-1/3 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold/10 blur-3xl" />
      </div>

      <Ambience tone="night" petals={opened ? 12 : 16} fireflies={14} hearts={opened ? 16 : 6} />

      <FlowerField count={2} minH={120} maxH={230} minSize={64} maxSize={96} seed={11} className="left-0 right-auto z-[6] h-[240px] w-[24%]" />
      <FlowerField count={2} minH={120} maxH={230} minSize={64} maxSize={96} seed={17} className="left-auto right-0 z-[6] h-[240px] w-[24%]" />

      <div className="relative z-10 flex w-full flex-col items-center">
        <AnimatePresence mode="wait">
          {!opened ? (
            <motion.div
              key="envelope"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 70, scale: 0.9 }}
              transition={{ duration: 0.9 }}
              className="mt-24 sm:mt-28"
            >
              <Envelope onOpened={() => setOpened(true)} />
            </motion.div>
          ) : (
            <LetterPaper key="letter">
              <Button onClick={onNext}>One last little surprise</Button>
            </LetterPaper>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
