import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const texts = {
  en: {
    saveDate: 'Save the Date',
    bride: ' Rashmika ',
    groom: 'Vijay',
    message: 'Together with their families, they invite you to join them in celebrating their love, union, and the beginning of a beautiful forever.',
    when: 'When',
    whenDetail: 'Saturday, Oct 24, 2026',
    where: 'Where',
    whereDetail: 'Novotol, Vizag, India',
    scroll: 'Scroll to Explore',
  },
  te: {
    saveDate: 'Save the Date',
    bride: 'రష్మిక',
    groom: 'విజయ్',
    message: 'మా కుటుంబ సభ్యుల సమక్షంలో, మా వివాహ బంధం మరియు ఒక నూతన ప్రయాణం ప్రారంభించే ఈ మధుర క్షణాలలో పాలుపంచుకోవాల్సిందిగా మిమ్మల్ని ప్రేమతో ఆహ్వానిస్తున్నాము.',
    when: 'When',
    whenDetail: 'శనివారం, అక్టోబర్ 24, 2026',
    where: 'Where',
    whereDetail: 'నోవోటోల్, వైజాగ్ , భారతదేశం',
    scroll: 'మరిన్ని వివరాల కోసం క్రిందికి స్క్రోల్ చేయండి',
  }
};

export default function HeroSection({ lang }) {
  const t = texts[lang] || texts.te;

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center bg-ivory-light dark:bg-[#151311] px-6 py-20 text-center overflow-hidden"
    >
      {/* Elegant Background Floral Accents (Soft SVG lines) */}
      <div className="absolute top-10 left-10 w-48 h-48 opacity-10 dark:opacity-5 pointer-events-none select-none">
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-gold dark:stroke-gold-light fill-none stroke-[0.8]">
          <path d="M10,90 Q30,60 60,60 T90,10 M60,60 Q40,30 20,40 M40,50 Q60,30 80,40 M60,60 Q70,75 65,90" />
        </svg>
      </div>
      <div className="absolute bottom-10 right-10 w-48 h-48 opacity-10 dark:opacity-5 pointer-events-none select-none rotate-180">
        <svg viewBox="0 0 100 100" className="w-full h-full stroke-gold dark:stroke-gold-light fill-none stroke-[0.8]">
          <path d="M10,90 Q30,60 60,60 T90,10 M60,60 Q40,30 20,40 M40,50 Q60,30 80,40 M60,60 Q70,75 65,90" />
        </svg>
      </div>

      <div className="max-w-4xl mx-auto flex flex-col items-center z-10">
        {/* Soft Invitation Badge */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-xs tracking-[0.3em] uppercase font-sans text-gold-dark dark:text-gold mb-6 font-semibold"
        >
          {t.saveDate}
        </motion.span>

        {/* Couple Names */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="flex flex-col md:flex-row items-center justify-center font-elegant tracking-wide mb-8 w-full"
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-luxury-charcoal dark:text-ivory-light">
            {t.bride}
          </h1>
          <span className="text-3xl sm:text-4xl md:text-5xl my-2 md:my-0 md:mx-8 gold-text-gradient font-light italic">&amp;</span>
          <h1 className="text-5xl sm:text-7xl md:text-8xl lg:text-9xl font-light text-luxury-charcoal dark:text-ivory-light">
            {t.groom}
          </h1>
        </motion.div>

        {/* Elegant Floral Divider */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, delay: 0.8 }}
          className="w-full max-w-xs flex items-center justify-center my-4 opacity-75"
        >
          <div className="h-[1px] flex-grow bg-gradient-to-r from-transparent to-gold-dark/40 dark:to-gold/30"></div>
          <div className="mx-4 text-gold-dark dark:text-gold text-lg">🌸</div>
          <div className="h-[1px] flex-grow bg-gradient-to-l from-transparent to-gold-dark/40 dark:to-gold/30"></div>
        </motion.div>

        {/* Elegant Invitation Message */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.6 }}
          className="font-elegant text-lg sm:text-xl md:text-2xl text-luxury-charcoal/80 dark:text-ivory-dark max-w-2xl italic leading-relaxed mb-8"
        >
          {t.message}
        </motion.p>

        {/* Wedding Date & Location Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.9 }}
          className="border border-gold-light/40 dark:border-gold-dark/30 rounded-lg py-5 px-6 sm:px-10 bg-white/40 dark:bg-luxury-slate/30 backdrop-blur-sm shadow-sm flex flex-col md:flex-row items-center md:space-x-8 md:space-y-0 space-y-4 max-w-md md:max-w-2xl w-full"
        >
          <div className="text-center w-full md:w-auto">
            <span className="block text-xs font-sans uppercase tracking-[0.2em] text-gold-dark dark:text-gold font-medium">{t.when}</span>
            <span className="font-elegant text-lg md:text-xl font-medium text-luxury-charcoal dark:text-ivory-light">
              {t.whenDetail}
            </span>
          </div>
          <div className="hidden md:block w-[1px] h-10 bg-gold-light/40 dark:bg-gold-dark/30"></div>
          <div className="text-center w-full md:w-auto">
            <span className="block text-xs font-sans uppercase tracking-[0.2em] text-gold-dark dark:text-gold font-medium">{t.where}</span>
            <span className="font-elegant text-lg md:text-xl font-medium text-luxury-charcoal dark:text-ivory-light">
              {t.whereDetail}
            </span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.6, y: [0, 8, 0] }}
        transition={{
          opacity: { delay: 1.5, duration: 1 },
          y: { repeat: Infinity, duration: 2, ease: 'easeInOut' }
        }}
        className="absolute bottom-10 flex flex-col items-center cursor-pointer pointer-events-none"
      >
        <span className="text-[10px] uppercase font-sans tracking-[0.3em] text-gold-dark dark:text-gold mb-2 font-medium">
          {t.scroll}
        </span>
        <ChevronDown className="w-4 h-4 text-gold-dark dark:text-gold" />
      </motion.div>
    </section>
  );
}
