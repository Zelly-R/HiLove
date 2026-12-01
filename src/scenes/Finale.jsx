import { useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Ambience from '../components/Ambience';
import Button from '../components/Button';
import Cat from '../components/Cat';
import Milestone from '../components/Milestone';
import { FlowerField } from '../components/Flower';

const EMOJI = ['💋', '❤️', '💗', '💋'];
const BIG_EVERY = 20; // 20 taps = 20,000 kisses
const rand = (a, b) => a + Math.random() * (b - a);

let burstCounter = 0;
function makeBurst(x, y) {
  const stamp = ++burstCounter;
  return Array.from({ length: 38 }, (_, i) => {
    const a = Math.random() * Math.PI * 2;
    const d = rand(90, 270);
    return {
      id: `${stamp}-${i}`,
      x,
      y,
      dx: Math.cos(a) * d,
      dy: Math.sin(a) * d * 0.8 - 130,
      fall: rand(220, 460),
      size: rand(20, 42),
      rot: rand(-120, 120),
      dur: rand(2.2, 3.6),
      petal: i % 4 === 0,
      emoji: EMOJI[i % EMOJI.length],
    };
  });
}

function GlowingHeart({ kisses }) {
  return (
    <div className="relative flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
      <span className="ring absolute h-20 w-20 rounded-full border border-[#f4a3b5]/60" />
      <span className="ring absolute h-20 w-20 rounded-full border border-[#f4a3b5]/40" style={{ animationDelay: '1.2s' }} />
      <motion.div
        key={kisses}
        initial={{ scale: kisses ? 1.45 : 1 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', stiffness: 220, damping: 9 }}
      >
        <svg
          viewBox="0 0 100 90"
          className="heartbeat h-24 w-24 sm:h-28 sm:w-28"
          style={{ filter: 'drop-shadow(0 0 18px rgba(255,120,160,.95)) drop-shadow(0 0 44px rgba(255,90,130,.6))' }}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="heartGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#ff8fa8" />
              <stop offset="1" stopColor="#b8284a" />
            </linearGradient>
          </defs>
          <path
            d="M50 85 C10 55 0 30 15 15 C30 0 47 10 50 25 C53 10 70 0 85 15 C100 30 90 55 50 85Z"
            fill="url(#heartGrad)"
            stroke="#f0d28a"
            strokeWidth="1.2"
          />
          <path d="M22 24 Q28 14 40 16" fill="none" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity="0.55" />
        </svg>
      </motion.div>
    </div>
  );
}

export default function Finale({ onReplay }) {
  const [kisses, setKisses] = useState(0);
  const [particles, setParticles] = useState([]);
  const [milestone, setMilestone] = useState(false);
  const btn = useRef(null);

  const send = () => {
    const r = btn.current?.getBoundingClientRect();
    const x = r ? r.left + r.width / 2 : window.innerWidth / 2;
    const y = r ? r.top + r.height / 2 : window.innerHeight / 2;
    const next = kisses + 1;
    const hit = next % BIG_EVERY === 0;

    // a milestone gets two extra bursts from the sides of the screen
    const burst = [
      ...makeBurst(x, y),
      ...(hit ? [...makeBurst(window.innerWidth * 0.2, y), ...makeBurst(window.innerWidth * 0.8, y)] : []),
    ];
    const ids = new Set(burst.map((p) => p.id));
    setParticles((p) => [...p, ...burst]);
    setKisses(next);
    setTimeout(() => setParticles((p) => p.filter((q) => !ids.has(q.id))), 4200);

    if (hit) setMilestone(true);
  };

  return (
    <section
      className="relative flex min-h-[100svh] flex-col items-center justify-between overflow-clip pt-12 text-center"
      style={{ background: 'linear-gradient(180deg,#240812 0%,#4a1124 38%,#8f2a43 72%,#c9707f 100%)' }}
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-24 h-80 w-80 -translate-x-1/2 rounded-full bg-[#ff7a9c]/20 blur-3xl" />
      </div>
      <Ambience tone="night" petals={18} fireflies={16} hearts={10} />

      <div className="relative z-10 flex w-full max-w-2xl flex-col items-center px-6">
        <GlowingHeart kisses={kisses} />

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4, delay: 0.3 }}
          className="text-glow mt-6 font-display text-[2rem] italic leading-tight text-cream sm:text-5xl"
        >
          No matter how many times I have to learn, I will keep learning how to love you better.
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.4, delay: 1.4 }}
          className="mt-5 font-hand text-4xl text-[#f9cfd6] sm:text-5xl"
        >
          I love you more, always
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 2.1 }}
          className="mt-8 flex flex-col items-center gap-3"
        >
          <div ref={btn}>
            <Button onClick={send}>Send You a Thousand Kisses 💋</Button>
          </div>
          <div className="h-7 font-hand text-2xl text-gold">
            {kisses > 0 && (
              <motion.span key={kisses} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}>
                {(kisses * 1000).toLocaleString()} kisses sent{kisses > 1 ? '... and counting' : ''}
              </motion.span>
            )}
          </div>
        </motion.div>
      </div>

      {/* rose field with the two cats sitting together */}
      <div className="relative z-10 mt-6 h-[300px] w-full sm:h-[330px]">
        <FlowerField count={10} minH={150} maxH={290} minSize={60} maxSize={100} seed={21} className="h-full" />
        <div className="absolute inset-x-0 bottom-3 z-20 flex items-end justify-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.6 }}
            className="w-[40vw] max-w-[170px] -rotate-3"
          >
            <Cat variant="black" className="h-auto w-full" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 1.8 }}
            className="-ml-3 w-[40vw] max-w-[170px] rotate-3"
          >
            <Cat variant="calico" className="h-auto w-full" />
          </motion.div>
        </div>
        <FlowerField count={14} minH={34} maxH={70} minSize={40} maxSize={60} seed={33} className="z-30 h-[90px]" />

        <div className="absolute inset-x-0 bottom-2 z-40 flex justify-center">
          <Button variant="ghost" onClick={onReplay} className="!px-5 !py-1.5 !text-base">
            Read the letter again
          </Button>
        </div>
      </div>

      {/* every 20,000 kisses: the big reveal */}
      <AnimatePresence>
        {milestone && (
          <Milestone
            key="milestone"
            onClose={() => setMilestone(false)}
            onReplay={() => {
              setMilestone(false);
              onReplay();
            }}
          />
        )}
      </AnimatePresence>

      {/* kiss + petal burst */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] overflow-clip">
        <AnimatePresence>
          {particles.map((p) => (
            <motion.span
              key={p.id}
              className="absolute block"
              style={{
                left: p.x,
                top: p.y,
                fontSize: p.size,
                marginLeft: -p.size / 2,
                marginTop: -p.size / 2,
                lineHeight: 1,
              }}
              initial={{ x: 0, y: 0, scale: 0, opacity: 1, rotate: 0 }}
              animate={{
                x: [0, p.dx, p.dx * 1.15],
                y: [0, p.dy, p.dy + p.fall],
                scale: [0, 1.25, 1],
                opacity: [1, 1, 0],
                rotate: [0, p.rot, p.rot * 2],
              }}
              transition={{ duration: p.dur, times: [0, 0.35, 1], ease: 'easeOut' }}
            >
              {p.petal ? (
                <span
                  className="block"
                  style={{
                    width: p.size * 0.6,
                    height: p.size * 0.75,
                    background: 'linear-gradient(135deg,#f9c4cf,#c9456b)',
                    borderRadius: '70% 0 70% 0',
                  }}
                />
              ) : (
                p.emoji
              )}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </section>
  );
}
