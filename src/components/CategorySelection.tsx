import { motion } from 'framer-motion';
import { type Lang, translations } from '../i18n';

interface CategorySelectionProps {
  lang: Lang;
  onSelect: (cat: 'wedding' | 'birthday') => void;
}

export default function CategorySelection({ lang, onSelect }: CategorySelectionProps) {
  const t = translations[lang];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-10 relative">
      {/* Hero text */}
      <motion.div
        className="text-center mb-12 md:mb-16"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      >
        <motion.p
          className="text-gold-400/60 text-xs tracking-[0.4em] uppercase mb-4 font-medium"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {t.tagline}
        </motion.p>
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif font-bold leading-tight mb-6">
          <span className="text-shimmer">{t.heroTitle}</span>
        </h1>
        <p className="text-white/40 text-base md:text-lg max-w-xl mx-auto font-light">
          {t.heroSubtitle}
        </p>
      </motion.div>

      {/* Category label */}
      <motion.p
        className="text-white/30 text-sm tracking-[0.2em] uppercase mb-8 font-medium"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        {t.chooseCategory}
      </motion.p>

      {/* Category cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full max-w-4xl">
        {/* Wedding Card */}
        <motion.button
          onClick={() => onSelect('wedding')}
          className="group relative rounded-2xl overflow-hidden cursor-pointer text-left"
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-rose-500/20 via-pink-500/10 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="absolute inset-0 glass" />

          {/* Decorative border */}
          <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-rose-500/30 transition-colors duration-500" />

          {/* Animated accent line */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-rose-500 to-transparent"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.5 }}
          />

          <div className="relative p-8 md:p-10 flex flex-col h-full min-h-[280px] md:min-h-[340px] justify-between">
            {/* Icon */}
            <div className="mb-6">
              <motion.div
                className="w-16 h-16 rounded-2xl bg-rose-500/10 flex items-center justify-center text-3xl border border-rose-500/20"
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
              >
                💒
              </motion.div>
            </div>

            {/* Content */}
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3 group-hover:text-rose-300 transition-colors duration-500">
                {t.weddingTitle}
              </h2>
              <p className="text-white/40 text-sm md:text-base font-light leading-relaxed mb-6">
                {t.weddingDesc}
              </p>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-2 text-rose-400/70 group-hover:text-rose-300 transition-colors duration-300">
              <span className="text-sm font-medium tracking-wide">{t.exploreTemplates}</span>
              <motion.svg
                width="20" height="20" viewBox="0 0 20 20" fill="none"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </motion.svg>
            </div>
          </div>
        </motion.button>

        {/* Birthday Card */}
        <motion.button
          onClick={() => onSelect('birthday')}
          className="group relative rounded-2xl overflow-hidden cursor-pointer text-left"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          whileHover={{ scale: 1.02, y: -5 }}
          whileTap={{ scale: 0.98 }}
        >
          {/* Background gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-violet-500/20 via-purple-500/10 to-fuchsia-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <div className="absolute inset-0 glass" />

          {/* Decorative border */}
          <div className="absolute inset-0 rounded-2xl border border-white/5 group-hover:border-violet-500/30 transition-colors duration-500" />

          {/* Animated accent line */}
          <motion.div
            className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-violet-500 to-transparent"
            initial={{ scaleX: 0 }}
            whileHover={{ scaleX: 1 }}
            transition={{ duration: 0.5 }}
          />

          <div className="relative p-8 md:p-10 flex flex-col h-full min-h-[280px] md:min-h-[340px] justify-between">
            {/* Icon */}
            <div className="mb-6">
              <motion.div
                className="w-16 h-16 rounded-2xl bg-violet-500/10 flex items-center justify-center text-3xl border border-violet-500/20"
                whileHover={{ rotate: [0, -5, 5, 0] }}
                transition={{ duration: 0.5 }}
              >
                🎂
              </motion.div>
            </div>

            {/* Content */}
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-white mb-3 group-hover:text-violet-300 transition-colors duration-500">
                {t.birthdayTitle}
              </h2>
              <p className="text-white/40 text-sm md:text-base font-light leading-relaxed mb-6">
                {t.birthdayDesc}
              </p>
            </div>

            {/* CTA */}
            <div className="flex items-center gap-2 text-violet-400/70 group-hover:text-violet-300 transition-colors duration-300">
              <span className="text-sm font-medium tracking-wide">{t.exploreTemplates}</span>
              <motion.svg
                width="20" height="20" viewBox="0 0 20 20" fill="none"
                animate={{ x: [0, 5, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                <path d="M7.5 5L12.5 10L7.5 15" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </motion.svg>
            </div>
          </div>
        </motion.button>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 flex flex-col items-center gap-2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-white/20 text-xs tracking-widest uppercase">{t.scrollToExplore}</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M5 7.5L10 12.5L15 7.5" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </motion.div>
    </div>
  );
}
