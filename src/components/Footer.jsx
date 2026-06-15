import React from 'react';
import { Heart, ChevronUp } from 'lucide-react';

const texts = {
  en: {
    bride: 'Rashmika',
    groom: 'Vijay',
    quote: '"Love does not consist in gazing at each other, but in looking outward together in the same direction."',
    backToTop: 'Back to Top',
    copyright: 'Rashmika & Vijay Wedding. All rights reserved.',
  },
  te: {
    bride: 'రష్మిక',
    groom: 'విజయ్',
    quote: '"ప్రేమ అంటే ఒకరినొకరు చూసుకోవడం కాదు, ఇద్దరూ కలిసి ఒకే దిశ వైపు చూడటం."',
    backToTop: 'పైకి వెళ్ళండి',
    copyright: 'రష్మిక & విజయ్ వివాహం. సర్వ హక్కులూ ప్రత్యేకించబడినవి.',
  }
};

export default function Footer({ lang }) {
  const t = texts[lang] || texts.te;

  return (
    <footer className="bg-ivory-dark/40 dark:bg-[#12100f] py-16 px-6 border-t border-gold-light/20 dark:border-gold-dark/10 transition-colors duration-500 text-center relative">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Monogram / Signature */}
        <div className="flex items-center space-x-2 text-2xl font-elegant tracking-widest text-gold-dark dark:text-gold mb-4">
          <span>{t.bride}</span>
          <Heart className="w-4.5 h-4.5 fill-gold-dark dark:fill-gold text-gold-dark dark:text-gold" />
          <span>{t.groom}</span>
        </div>

        {/* Closing Quote */}
        <p className="font-elegant text-lg text-luxury-charcoal/60 dark:text-ivory-dark/60 italic max-w-md mb-8">
          {t.quote}
        </p>

        {/* Back to top hook */}
        <a
          href="#home"
          className="inline-flex flex-col items-center group text-luxury-charcoal/50 dark:text-ivory-dark/40 hover:text-gold-dark dark:hover:text-gold transition-colors duration-200 mb-8"
        >
          <ChevronUp className="w-5 h-5 mb-1 group-hover:-translate-y-1 transition-transform" />
          <span className="text-[9px] uppercase tracking-[0.25em] font-sans font-semibold">{t.backToTop}</span>
        </a>

        {/* Copyright info */}
        <p className="text-[10px] font-sans tracking-widest text-luxury-charcoal/40 dark:text-ivory-dark/30 uppercase">
          &copy; {new Date().getFullYear()} {t.copyright}
        </p>
      </div>
    </footer>
  );
}
