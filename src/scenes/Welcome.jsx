import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import Ambience from '../components/Ambience';
import Button from '../components/Button';
import { RoseField } from '../components/Rose';

export default function Welcome({ onNext }) {
  return (
    <section
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-clip px-6 pb-48 pt-16 text-center"
      style={{ background: 'radial-gradient(ellipse at 50% 108%, #9a2d49 0%, #571328 42%, #240812 100%)' }}
    >
      {/* dreamy bokeh */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-20 top-10 h-72 w-72 rounded-full bg-[#e0607e]/20 blur-3xl" />
        <div className="absolute -right-16 top-1/3 h-80 w-80 rounded-full bg-gold/15 blur-3xl" />
        <div className="absolute left-1/3 top-0 h-56 w-56 rounded-full bg-[#f9c4cf]/10 blur-3xl" />
      </div>

      <Ambience tone="night" petals={24} fireflies={18} hearts={8} />

      <RoseField count={9} minH={120} maxH={250} minSize={62} maxSize={104} seed={3} className="z-[6] h-[280px]" />
      <RoseField count={12} minH={46} maxH={96} minSize={44} maxSize={68} seed={9} className="z-[8] h-[110px]" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[9] h-16 bg-gradient-to-t from-[#1b0a10] to-transparent"
      />

      <div className="relative z-10 flex max-w-3xl flex-col items-center">
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mb-8 flex items-center gap-2 font-display text-sm uppercase tracking-[0.35em] text-gold sm:text-base"
        >
          <Sparkles size={16} /> A Little Garden of Love 🌹 <Sparkles size={16} />
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 0.5, ease: 'easeOut' }}
          className="text-glow font-display text-[2.6rem] font-medium italic leading-[1.1] text-cream sm:text-6xl md:text-7xl"
        >
          For the girl who makes my world more <span className="text-[#f4a3b5]">beautiful.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, delay: 1.4 }}
          className="mt-6 font-hand text-[1.7rem] text-blush sm:text-4xl"
        >
          I made something little and special for you, my love.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 2.1 }}
          className="mt-10"
        >
          <Button onClick={onNext}>Enter My Little Garden</Button>
        </motion.div>
      </div>
    </section>
  );
}
