import React from 'react';
import { motion } from 'framer-motion';

const texts = {
  en: {
    intro: 'Introducing',
    title: 'The Happy Couple',

    brideName: 'Rashmika Mandanna',
    brideRole: 'The Bride',
    brideBio:
      'Rashmika is known for her charming personality, radiant smile, and compassionate heart. Her warmth and positivity inspire everyone around her, and she looks forward to beginning a beautiful new chapter with Vijay.',

    groomName: 'Vijay Deverakonda',
    groomRole: 'The Groom',
    groomBio:
      'Vijay is admired for his confidence, determination, and kind nature. Passionate about life and driven by his dreams, he believes that finding Rashmika was destiny and is excited to build a lifetime of happiness together.',
  },

  te: {
    intro: 'పరిచయం',
    title: 'వధూవరుల పరిచయం',

    brideName: 'రష్మిక మందన్న',
    brideRole: 'వధువు',
    brideBio:
      'రష్మిక తన అందమైన చిరునవ్వు, స్నేహపూర్వక స్వభావం మరియు ప్రేమతో నిండిన హృదయానికి ప్రసిద్ధి చెందింది. ఆమె సానుకూల దృక్పథం ప్రతి ఒక్కరిని ఆకట్టుకుంటుంది. విజయ్‌తో కలిసి జీవితంలోని కొత్త అధ్యాయాన్ని ప్రారంభించడానికి ఎంతో ఆనందంగా ఎదురుచూస్తోంది.',

    groomName: 'విజయ్ దేవరకొండ',
    groomRole: 'వరుడు',
    groomBio:
      'విజయ్ తన ఆత్మవిశ్వాసం, కష్టపడి పనిచేసే తత్వం మరియు మంచి మనసుకు ప్రసిద్ధి చెందాడు. జీవితాన్ని ప్రేమించే ఆయన, రష్మికను కలవడం తన అదృష్టంగా భావిస్తూ, ఆమెతో కలిసి ఆనందకరమైన భవిష్యత్తును నిర్మించడానికి సిద్ధంగా ఉన్నాడు.',
  }
};

export default function CoupleSection({ lang }) {
  const t = texts[lang] || texts.te;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 1, ease: 'easeOut' },
    },
  };

  return (
    <section
      id="couple"
      className="py-24 px-6 bg-white dark:bg-[#1a1715] transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase font-sans tracking-[0.25em] text-gold-dark dark:text-gold font-semibold block mb-3">
            {t.intro}
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-luxury-charcoal dark:text-ivory-light mb-4 font-elegant">
            {t.title}
          </h2>
          <div className="w-12 h-[1px] bg-gold dark:bg-gold-light mx-auto"></div>
        </div>

        {/* Couple Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid md:grid-cols-2 gap-16 md:gap-12 lg:gap-24"
        >
          {/* Bride Card */}
          <motion.div variants={itemVariants} className="flex flex-col items-center">
            <div className="wedding-photo-frame max-w-sm w-full mb-8 transform hover:scale-[1.02] transition-transform duration-300">
              <img
                src="/bride.jpg"
                alt={`${t.brideName} — ${t.brideRole}`}
                className="w-full aspect-[4/5] object-cover rounded-sm filter brightness-[0.97]"
              />
            </div>
            <h3 className="text-3xl font-light text-luxury-charcoal dark:text-ivory-light mb-2">
              {t.brideName}
            </h3>
            <span className="text-xs uppercase tracking-[0.2em] font-sans text-gold-dark dark:text-gold mb-4 font-semibold">
              {t.brideRole}
            </span>
            <p className="text-sm font-sans leading-relaxed text-center max-w-sm text-luxury-charcoal/70 dark:text-ivory-dark/70">
              {t.brideBio}
            </p>
          </motion.div>

          {/* Groom Card */}
          <motion.div variants={itemVariants} className="flex flex-col items-center">
            <div className="wedding-photo-frame max-w-sm w-full mb-8 transform hover:scale-[1.02] transition-transform duration-300">
              <img
                src="/groom.jpg"
                alt={`${t.groomName} — ${t.groomRole}`}
                className="w-full aspect-[4/5] object-cover rounded-sm filter brightness-[0.97]"
              />
            </div>
            <h3 className="text-3xl font-light text-luxury-charcoal dark:text-ivory-light mb-2">
              {t.groomName}
            </h3>
            <span className="text-xs uppercase tracking-[0.2em] font-sans text-gold-dark dark:text-gold mb-4 font-semibold">
              {t.groomRole}
            </span>
            <p className="text-sm font-sans leading-relaxed text-center max-w-sm text-luxury-charcoal/70 dark:text-ivory-dark/70">
              {t.groomBio}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
