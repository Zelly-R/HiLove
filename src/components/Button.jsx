import { motion } from 'framer-motion';

export default function Button({ children, onClick, variant = 'primary', className = '', ...rest }) {
  if (variant === 'ghost') {
    return (
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={onClick}
        className={`rounded-full border border-gold/40 bg-white/5 px-6 py-2.5 font-display text-lg italic text-cream/90 backdrop-blur-md transition-colors hover:bg-white/10 ${className}`}
        {...rest}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.05, y: -2 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`glow-pulse relative overflow-hidden rounded-full border border-gold/70 bg-gradient-to-b from-[#a82f4d] to-burgundy px-8 py-4 font-display text-xl font-medium tracking-wide text-cream sm:px-10 sm:text-2xl ${className}`}
      {...rest}
    >
      <span className="shimmer pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/35 to-transparent" />
      <span className="relative flex items-center justify-center gap-2">{children}</span>
    </motion.button>
  );
}
