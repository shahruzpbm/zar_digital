import { useRef, useEffect, useCallback, useState } from 'react';
import { motion } from 'framer-motion';
import { type Lang, translations } from '../i18n';
import { type Template } from '../templates';
import PatternSVG from './PatternSVG';

interface TemplateViewerProps {
  lang: Lang;
  templates: Template[];
  category: 'wedding' | 'birthday';
  onBack: () => void;
}

function TemplateCard({
  template,
  lang,
  category,
  index,
  isActive,
}: {
  template: Template;
  lang: Lang;
  category: 'wedding' | 'birthday';
  index: number;
  isActive: boolean;
}) {
  const t = translations[lang];
  const catLabel = category === 'wedding' ? t.wedding : t.birthday;
  const styleName = template.styleName[lang];

  const orderUrl = `https://t.me/kvonu?text=${encodeURIComponent(
    `${t.orderMessage} #${template.id} (${catLabel}, ${t.style}: ${styleName}).`
  )}`;

  const featureLabels: Record<string, string> = {
    timer: t.timer,
    music: t.music,
    rsvp: t.rsvp,
    map: t.map,
    gallery: t.gallery,
    slideshow: t.slideshow,
    countdown: t.countdown,
    wishes: t.wishes,
    confetti: t.confetti,
    video: t.video,
    quiz: t.quiz,
    guestbook: t.guestbook,
    dresscode: t.dresscode,
    menu: t.menu,
    seating: t.seating,
    story: t.story,
    animations: t.animations,
    theme: t.theme,
    filters: t.filters,
    stickers: t.stickers,
    voiceMsg: t.voiceMsg,
  };

  const featureIcons: Record<string, string> = {
    timer: '⏱️',
    music: '🎵',
    rsvp: '✉️',
    map: '📍',
    gallery: '🖼️',
    slideshow: '📸',
    countdown: '⏳',
    wishes: '💌',
    confetti: '🎊',
    video: '🎬',
    quiz: '🧩',
    guestbook: '📖',
    dresscode: '👔',
    menu: '🍽️',
    seating: '💺',
    story: '📝',
    animations: '✨',
    theme: '🎨',
    filters: '🔮',
    stickers: '🏷️',
    voiceMsg: '🎤',
  };

  return (
    <motion.div
      className="snap-item w-full flex items-center justify-center p-4 md:p-8"
      style={{ minHeight: '100vh' }}
      initial={{ opacity: 0 }}
      animate={{ opacity: isActive ? 1 : 0.3 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div
        className="relative w-full max-w-5xl mx-auto rounded-3xl overflow-hidden"
        initial={{ opacity: 0, y: 60, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: false, amount: 0.3 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Card background */}
        <div className="absolute inset-0 bg-dark-800/90 backdrop-blur-xl" />
        <div className="absolute inset-0 border border-white/[0.06] rounded-3xl" />

        {/* Pattern overlay */}
        <div className="absolute inset-0 opacity-40">
          <PatternSVG pattern={template.pattern} color={template.accentColor} />
        </div>

        {/* Gradient accent top */}
        <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${template.gradient}`} />

        {/* Content grid */}
        <div className="relative grid grid-cols-1 lg:grid-cols-2 gap-0">
          {/* Left: Visual Preview */}
          <div className="relative p-8 md:p-12 flex flex-col items-center justify-center min-h-[300px] lg:min-h-[500px]">
            {/* Gradient orb */}
            <div
              className={`absolute w-64 h-64 rounded-full bg-gradient-to-br ${template.gradient} opacity-10 blur-3xl`}
              style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
            />

            {/* Template number badge */}
            <motion.div
              className="absolute top-6 left-6 md:top-8 md:left-8"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.3 }}
            >
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10">
                <span className="text-xs font-mono text-white/40">#{template.id}</span>
              </div>
            </motion.div>

            {/* Big emoji + template preview */}
            <motion.div
              className="relative z-10 flex flex-col items-center"
              initial={{ scale: 0.8, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 0.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              {/* Decorative ring */}
              <div className="relative">
                <motion.div
                  className={`w-32 h-32 md:w-40 md:h-40 rounded-3xl bg-gradient-to-br ${template.gradient} flex items-center justify-center shadow-2xl`}
                  style={{
                    boxShadow: `0 20px 60px ${template.accentColor}30, 0 0 120px ${template.accentColor}10`,
                  }}
                  whileHover={{
                    rotate: [0, -3, 3, 0],
                    scale: 1.05,
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <span className="text-5xl md:text-6xl">{template.emoji}</span>
                </motion.div>

                {/* Orbiting dots */}
                <motion.div
                  className="absolute -inset-4"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                >
                  <div
                    className="absolute top-0 left-1/2 w-2 h-2 rounded-full"
                    style={{ background: template.accentColor, opacity: 0.4 }}
                  />
                  <div
                    className="absolute bottom-0 left-1/2 w-1.5 h-1.5 rounded-full"
                    style={{ background: template.accentColor, opacity: 0.3 }}
                  />
                </motion.div>
              </div>

              {/* Style badge below icon */}
              <motion.div
                className="mt-6 px-4 py-2 rounded-xl bg-white/5 border border-white/10"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false }}
                transition={{ delay: 0.5 }}
              >
                <span className="text-sm font-medium text-white/60">{styleName}</span>
              </motion.div>
            </motion.div>

            {/* Template index */}
            <div className="absolute bottom-6 left-6 md:bottom-8 md:left-8">
              <span className="text-6xl md:text-8xl font-serif font-bold text-white/[0.03]">
                {String(index + 1).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Right: Details */}
          <div className="relative p-8 md:p-12 flex flex-col justify-center border-t lg:border-t-0 lg:border-l border-white/[0.04]">
            {/* Category badge */}
            <motion.div
              className="mb-4"
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.3 }}
            >
              <span
                className="text-xs tracking-[0.2em] uppercase font-medium px-3 py-1 rounded-full border"
                style={{
                  color: template.accentColor,
                  borderColor: `${template.accentColor}30`,
                  background: `${template.accentColor}10`,
                }}
              >
                {catLabel}
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              className="text-3xl md:text-4xl font-serif font-bold text-white mb-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.35 }}
            >
              {styleName}
            </motion.h2>

            {/* ID */}
            <motion.p
              className="text-white/30 text-sm font-mono mb-6"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: false }}
              transition={{ delay: 0.4 }}
            >
              {t.templateId} #{template.id}
            </motion.p>

            {/* Features */}
            <motion.div
              className="mb-8"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.45 }}
            >
              <p className="text-white/30 text-xs tracking-[0.15em] uppercase mb-3 font-medium">
                {t.features}
              </p>
              <div className="flex flex-wrap gap-2">
                {template.features.map((f, fi) => (
                  <motion.span
                    key={f}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06] text-white/50 text-xs font-medium"
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.5 + fi * 0.05 }}
                    whileHover={{
                      background: `${template.accentColor}15`,
                      borderColor: `${template.accentColor}30`,
                      color: template.accentColor,
                    }}
                  >
                    <span>{featureIcons[f] || '✦'}</span>
                    {featureLabels[f] || f}
                  </motion.span>
                ))}
              </div>
            </motion.div>

            {/* Divider */}
            <div className="w-full h-[1px] bg-white/[0.04] mb-8" />

            {/* Order button */}
            <motion.a
              href={orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-xl font-semibold text-sm overflow-hidden transition-all duration-500"
              style={{
                background: `linear-gradient(135deg, ${template.accentColor}20, ${template.accentColor}10)`,
                border: `1px solid ${template.accentColor}30`,
              }}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: false }}
              transition={{ delay: 0.6 }}
              whileHover={{
                scale: 1.03,
                boxShadow: `0 10px 40px ${template.accentColor}25`,
              }}
              whileTap={{ scale: 0.97 }}
            >
              {/* Hover fill */}
              <div
                className={`absolute inset-0 bg-gradient-to-r ${template.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
              />

              <span className="relative z-10 flex items-center gap-3" style={{ color: template.accentColor }}>
                <span className="group-hover:text-white transition-colors duration-500">
                  {t.orderBtn}
                </span>
                {/* Telegram icon */}
                <svg
                  width="18" height="18" viewBox="0 0 24 24" fill="currentColor"
                  className="group-hover:text-white transition-colors duration-500"
                >
                  <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.562 8.161l-1.97 9.281c-.146.658-.537.818-1.084.508l-3-2.211-1.447 1.394c-.16.16-.295.295-.605.295l.213-3.053 5.56-5.023c.242-.213-.054-.333-.373-.121l-6.871 4.326-2.962-.924c-.643-.204-.657-.643.136-.953l11.573-4.461c.537-.194 1.006.131.83.942z"/>
                </svg>
              </span>

              {/* Animated arrow */}
              <motion.span
                className="relative z-10 group-hover:text-white transition-colors duration-500"
                style={{ color: template.accentColor }}
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.5, repeat: Infinity }}
              >
                →
              </motion.span>
            </motion.a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function TemplateViewer({ lang, templates, category, onBack: _onBack }: TemplateViewerProps) {
  void _onBack;
  const t = translations[lang];
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = useCallback(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const scrollTop = container.scrollTop;
    const itemHeight = container.clientHeight;
    const newIndex = Math.round(scrollTop / itemHeight);
    setActiveIndex(Math.max(0, Math.min(newIndex, templates.length - 1)));
  }, [templates.length]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    container.addEventListener('scroll', handleScroll, { passive: true });
    return () => container.removeEventListener('scroll', handleScroll);
  }, [handleScroll]);

  const scrollToIndex = (idx: number) => {
    if (!containerRef.current) return;
    const itemHeight = containerRef.current.clientHeight;
    containerRef.current.scrollTo({ top: idx * itemHeight, behavior: 'smooth' });
  };

  const title = category === 'wedding' ? t.weddingTitle : t.birthdayTitle;

  return (
    <motion.div
      className="fixed inset-0 z-30 bg-dark-900"
      initial={{ opacity: 0, x: 100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -100 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      {/* Scroll container */}
      <div
        ref={containerRef}
        className="snap-container"
        style={{ scrollSnapType: 'y mandatory', overflowY: 'auto', height: '100vh' }}
      >
        {/* Header spacer + intro */}
        <div
          className="snap-item flex flex-col items-center justify-center text-center px-4"
          style={{ minHeight: '100vh', scrollSnapAlign: 'start' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            <span className="text-6xl mb-6 block">{category === 'wedding' ? '💒' : '🎂'}</span>
            <h1 className="text-4xl md:text-6xl font-serif font-bold text-white mb-4">
              {title}
            </h1>
            <p className="text-white/30 text-sm tracking-[0.2em] uppercase mb-2">
              {templates.length} {t.exploreTemplates.toLowerCase()}
            </p>
            <motion.div
              className="mt-8 flex flex-col items-center gap-2"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-white/20 text-xs tracking-widest uppercase">{t.scrollToExplore}</span>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M6 9L12 15L18 9" stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.div>
          </motion.div>
        </div>

        {/* Template cards */}
        {templates.map((tmpl, i) => (
          <TemplateCard
            key={tmpl.id}
            template={tmpl}
            lang={lang}
            category={category}
            index={i}
            isActive={activeIndex === i + 1}
          />
        ))}
      </div>

      {/* Side navigation dots */}
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-40 flex flex-col gap-2">
        {templates.map((tmpl, i) => (
          <motion.button
            key={tmpl.id}
            onClick={() => scrollToIndex(i + 1)}
            className="group relative flex items-center justify-end"
            whileHover={{ scale: 1.2 }}
          >
            {/* Tooltip */}
            <span className="absolute right-6 whitespace-nowrap text-xs text-white/0 group-hover:text-white/60 transition-colors duration-300 font-mono">
              #{tmpl.id}
            </span>
            <motion.div
              className="rounded-full transition-all duration-300"
              style={{
                width: activeIndex === i + 1 ? 12 : 6,
                height: 6,
                background: activeIndex === i + 1 ? tmpl.accentColor : 'rgba(255,255,255,0.15)',
                borderRadius: activeIndex === i + 1 ? 3 : '50%',
              }}
            />
          </motion.button>
        ))}
      </div>

      {/* Bottom bar with template counter */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40">
        <motion.div
          className="glass px-5 py-2.5 rounded-full flex items-center gap-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <span className="text-white/30 text-xs font-mono">
            {activeIndex > 0 ? String(activeIndex).padStart(2, '0') : '00'} / {String(templates.length).padStart(2, '0')}
          </span>
          <div className="w-20 h-[2px] bg-white/10 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background: activeIndex > 0 ? templates[activeIndex - 1]?.accentColor || '#D4A017' : '#D4A017',
                width: `${((activeIndex) / templates.length) * 100}%`,
              }}
              transition={{ duration: 0.3 }}
            />
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
