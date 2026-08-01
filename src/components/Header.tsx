import { motion } from 'framer-motion';
import { type Lang } from '../i18n';

interface HeaderProps {
  lang: Lang;
  setLang: (l: Lang) => void;
  show: boolean;
  onBack?: () => void;
  showBack?: boolean;
}

const langs: { key: Lang; flag: string; label: string }[] = [
  { key: 'uz', flag: '🇺🇿', label: "O'zbekcha" },
  { key: 'ru', flag: '🇷🇺', label: 'Русский' },
  { key: 'en', flag: '🇬🇧', label: 'English' },
];

export default function Header({ lang, setLang, show, onBack, showBack }: HeaderProps) {
  if (!show) return null;

  return (
    <motion.header
      className="fixed top-0 left-0 right-0 z-50 glass-strong"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Left: Back button or Logo */}
        <div className="flex items-center gap-3">
          {showBack && onBack && (
            <motion.button
              onClick={onBack}
              className="flex items-center gap-2 text-white/60 hover:text-white transition-colors duration-300 mr-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: -3 }}
              whileTap={{ scale: 0.95 }}
            >
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.button>
          )}
          <motion.div
            className="flex items-center gap-2 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            onClick={onBack}
          >
            <svg width="28" height="28" viewBox="0 0 80 80" fill="none">
              <path d="M40 10L65 30L40 70L15 30L40 10Z" stroke="url(#hg)" strokeWidth="2.5" fill="none"/>
              <path d="M15 30H65" stroke="url(#hg)" strokeWidth="1.5" fill="none" opacity="0.5"/>
              <defs>
                <linearGradient id="hg" x1="15" y1="10" x2="65" y2="70">
                  <stop offset="0%" stopColor="#FFE680"/>
                  <stop offset="100%" stopColor="#D4A017"/>
                </linearGradient>
              </defs>
            </svg>
            <span className="font-serif text-lg font-semibold">
              <span className="text-shimmer">Zar</span>
              <span className="text-white/80 ml-1">Digital</span>
            </span>
          </motion.div>
        </div>

        {/* Right: Language switcher */}
        <div className="flex items-center gap-1">
          {langs.map((l) => (
            <motion.button
              key={l.key}
              onClick={() => setLang(l.key)}
              className={`
                px-2.5 py-1.5 rounded-lg text-xs font-medium transition-all duration-300
                flex items-center gap-1.5
                ${lang === l.key
                  ? 'bg-gold-500/20 text-gold-400 border border-gold-500/30'
                  : 'text-white/40 hover:text-white/70 hover:bg-white/5 border border-transparent'
                }
              `}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-sm">{l.flag}</span>
              <span className="hidden sm:inline">{l.label}</span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.header>
  );
}
