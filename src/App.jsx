import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Welcome from './scenes/Welcome';
import Cats from './scenes/Cats';
import Letter from './scenes/Letter';
import Finale from './scenes/Finale';

export default function App() {
  const [scene, setScene] = useState('welcome');

  const go = (next) => {
    setScene(next);
    window.scrollTo({ top: 0 });
  };

  return (
    <main className="relative min-h-[100svh] overflow-x-clip bg-burgundy-deep text-cream">
      <AnimatePresence mode="wait">
        <motion.div
          key={scene}
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.99 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        >
          {scene === 'welcome' && <Welcome onNext={() => go('cats')} />}
          {scene === 'cats' && <Cats onNext={() => go('letter')} />}
          {scene === 'letter' && <Letter onNext={() => go('finale')} />}
          {scene === 'finale' && <Finale onReplay={() => go('letter')} />}
        </motion.div>
      </AnimatePresence>
    </main>
  );
}
