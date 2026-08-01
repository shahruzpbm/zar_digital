import { motion } from 'framer-motion';

interface SplashScreenProps {
  onFinish: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-dark-900"
      initial={{ opacity: 1 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: 'easeInOut' }}
    >
      {/* Animated background particles */}
      <div className="absolute inset-0 overflow-hidden">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 4 + 2,
              height: Math.random() * 4 + 2,
              left: `${Math.random() * 100}%`,
              background: `radial-gradient(circle, rgba(212,160,23,${Math.random() * 0.6 + 0.2}), transparent)`,
            }}
            initial={{ y: '100vh', opacity: 0, scale: 0 }}
            animate={{ y: '-10vh', opacity: [0, 1, 1, 0], scale: 1 }}
            transition={{
              duration: Math.random() * 3 + 2,
              delay: Math.random() * 1.5,
              ease: 'linear',
            }}
          />
        ))}
      </div>

      {/* Radial glow */}
      <motion.div
        className="absolute w-[600px] h-[600px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(212,160,23,0.15) 0%, transparent 70%)',
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: [0, 1.5, 1.2], opacity: [0, 0.8, 0.5] }}
        transition={{ duration: 2, ease: 'easeOut' }}
      />

      {/* Logo container */}
      <motion.div
        className="relative z-10 flex flex-col items-center gap-4"
        initial={{ scale: 0.5, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        onAnimationComplete={() => {
          setTimeout(onFinish, 1800);
        }}
      >
        {/* Diamond icon */}
        <motion.div
          className="relative"
          initial={{ rotate: -180, scale: 0 }}
          animate={{ rotate: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <svg width="80" height="80" viewBox="0 0 80 80" fill="none" className="drop-shadow-2xl">
            <motion.path
              d="M40 5L70 30L40 75L10 30L40 5Z"
              stroke="url(#gold-gradient)"
              strokeWidth="2"
              fill="none"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, ease: 'easeInOut', delay: 0.5 }}
            />
            <motion.path
              d="M10 30H70M40 5L25 30M40 5L55 30M25 30L40 75M55 30L40 75"
              stroke="url(#gold-gradient)"
              strokeWidth="1.5"
              fill="none"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ duration: 1.2, ease: 'easeInOut', delay: 1 }}
            />
            <defs>
              <linearGradient id="gold-gradient" x1="10" y1="5" x2="70" y2="75">
                <stop offset="0%" stopColor="#FFE680" />
                <stop offset="50%" stopColor="#D4A017" />
                <stop offset="100%" stopColor="#B8860B" />
              </linearGradient>
            </defs>
          </svg>
        </motion.div>

        {/* Brand name */}
        <motion.h1
          className="text-5xl md:text-7xl font-serif font-bold tracking-wider"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <span className="text-shimmer">Zar</span>
          <span className="text-white/90 ml-3">Digital</span>
        </motion.h1>

        {/* Tagline */}
        <motion.div
          className="flex items-center gap-3"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
        >
          <div className="w-8 h-[1px] bg-gradient-to-r from-transparent to-gold-500" />
          <p className="text-gold-400/70 text-sm tracking-[0.3em] uppercase font-light">
            Premium Digital Design
          </p>
          <div className="w-8 h-[1px] bg-gradient-to-l from-transparent to-gold-500" />
        </motion.div>

        {/* Loading bar */}
        <motion.div
          className="mt-8 w-48 h-[2px] bg-white/5 rounded-full overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <motion.div
            className="h-full rounded-full"
            style={{ background: 'linear-gradient(90deg, #D4A017, #FFE680, #D4A017)' }}
            initial={{ width: '0%' }}
            animate={{ width: '100%' }}
            transition={{ duration: 1.5, ease: 'easeInOut', delay: 1.5 }}
          />
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
