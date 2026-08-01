import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { type Lang } from './i18n';
import { weddingTemplates, birthdayTemplates } from './templates';
import SplashScreen from './components/SplashScreen';
import Header from './components/Header';
import BackgroundEffects from './components/BackgroundEffects';
import CategorySelection from './components/CategorySelection';
import TemplateViewer from './components/TemplateViewer';

type Screen = 'splash' | 'home' | 'templates';

export default function App() {
  const [screen, setScreen] = useState<Screen>('splash');
  const [lang, setLang] = useState<Lang>('ru');
  const [category, setCategory] = useState<'wedding' | 'birthday'>('wedding');

  const handleSplashFinish = () => {
    setScreen('home');
  };

  const handleCategorySelect = (cat: 'wedding' | 'birthday') => {
    setCategory(cat);
    setScreen('templates');
  };

  const handleBack = () => {
    setScreen('home');
  };

  const templates = category === 'wedding' ? weddingTemplates : birthdayTemplates;

  return (
    <div className="noise-overlay relative min-h-screen bg-dark-900 text-white overflow-hidden">
      <BackgroundEffects />

      {/* Header */}
      <Header
        lang={lang}
        setLang={setLang}
        show={screen !== 'splash'}
        showBack={screen === 'templates'}
        onBack={handleBack}
      />

      <AnimatePresence mode="wait">
        {/* Splash Screen */}
        {screen === 'splash' && (
          <SplashScreen key="splash" onFinish={handleSplashFinish} />
        )}

        {/* Home / Category Selection */}
        {screen === 'home' && (
          <motion.div
            key="home"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <CategorySelection lang={lang} onSelect={handleCategorySelect} />

            {/* Footer area with additional info */}
            <div className="relative z-10 pb-20">
              {/* Features showcase */}
              <div className="max-w-5xl mx-auto px-4 py-16">
                <motion.div
                  className="grid grid-cols-2 md:grid-cols-4 gap-4"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                >
                  {[
                    { icon: '🎨', value: '20+', label: { uz: 'Shablonlar', ru: 'Шаблонов', en: 'Templates' } },
                    { icon: '⚡', value: '24h', label: { uz: 'Tez yetkazish', ru: 'Быстрая доставка', en: 'Fast delivery' } },
                    { icon: '💎', value: '100%', label: { uz: 'Premium sifat', ru: 'Премиум качество', en: 'Premium quality' } },
                    { icon: '📱', value: '∞', label: { uz: 'Moslik', ru: 'Адаптивность', en: 'Responsive' } },
                  ].map((stat, i) => (
                    <motion.div
                      key={i}
                      className="glass rounded-2xl p-6 text-center"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.1 * i }}
                      whileHover={{ scale: 1.05, borderColor: 'rgba(212,160,23,0.2)' }}
                    >
                      <span className="text-2xl mb-2 block">{stat.icon}</span>
                      <span className="text-2xl md:text-3xl font-bold text-shimmer block mb-1">{stat.value}</span>
                      <span className="text-white/30 text-xs">{stat.label[lang]}</span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>

              {/* Process steps */}
              <div className="max-w-4xl mx-auto px-4 py-12">
                <motion.h3
                  className="text-center text-white/20 text-xs tracking-[0.3em] uppercase mb-10"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                >
                  {{
                    uz: 'Qanday ishlaydi',
                    ru: 'Как это работает',
                    en: 'How it works',
                  }[lang]}
                </motion.h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    {
                      step: '01',
                      icon: '👆',
                      title: { uz: 'Shablonni tanlang', ru: 'Выберите шаблон', en: 'Choose a template' },
                      desc: {
                        uz: "Ko'plab shablonlar orasidan o'zingizga yoqqanini tanlang",
                        ru: 'Выберите понравившийся шаблон из нашей коллекции',
                        en: 'Pick your favorite template from our collection',
                      },
                    },
                    {
                      step: '02',
                      icon: '💬',
                      title: { uz: 'Telegram orqali yozing', ru: 'Напишите в Telegram', en: 'Message on Telegram' },
                      desc: {
                        uz: "Buyurtma tugmasini bosing va Telegram orqali bog'laning",
                        ru: 'Нажмите кнопку заказа и свяжитесь через Telegram',
                        en: 'Click the order button and connect via Telegram',
                      },
                    },
                    {
                      step: '03',
                      icon: '🎉',
                      title: { uz: 'Natijani oling', ru: 'Получите результат', en: 'Get the result' },
                      desc: {
                        uz: "Tayyor raqamli taklifnomangizni oling va ulashing",
                        ru: 'Получите готовое цифровое приглашение и поделитесь им',
                        en: 'Receive your digital invitation and share it',
                      },
                    },
                  ].map((item, i) => (
                    <motion.div
                      key={i}
                      className="relative glass rounded-2xl p-8 text-center group"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.15 * i }}
                      whileHover={{ y: -5 }}
                    >
                      <div className="text-gold-500/20 text-5xl font-serif font-bold absolute top-4 right-6">
                        {item.step}
                      </div>
                      <span className="text-3xl mb-4 block">{item.icon}</span>
                      <h4 className="text-white/80 font-semibold mb-2">{item.title[lang]}</h4>
                      <p className="text-white/30 text-sm leading-relaxed">{item.desc[lang]}</p>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Footer */}
              <div className="text-center py-12 border-t border-white/[0.03]">
                <div className="flex items-center justify-center gap-2 mb-3">
                  <svg width="20" height="20" viewBox="0 0 80 80" fill="none">
                    <path d="M40 10L65 30L40 70L15 30L40 10Z" stroke="url(#fg)" strokeWidth="2.5" fill="none"/>
                    <defs>
                      <linearGradient id="fg" x1="15" y1="10" x2="65" y2="70">
                        <stop offset="0%" stopColor="#FFE680"/>
                        <stop offset="100%" stopColor="#D4A017"/>
                      </linearGradient>
                    </defs>
                  </svg>
                  <span className="font-serif text-sm">
                    <span className="text-gold-400">Zar</span>
                    <span className="text-white/50 ml-1">Digital</span>
                  </span>
                </div>
                <p className="text-white/15 text-xs">© 2026 Zar Digital. All rights reserved.</p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Template Viewer */}
        {screen === 'templates' && (
          <TemplateViewer
            key={`templates-${category}`}
            lang={lang}
            templates={templates}
            category={category}
            onBack={handleBack}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
