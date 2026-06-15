import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Heart, Info } from 'lucide-react';

const texts = {
  en: {
    subtitle: 'With Love',
    title: 'Blessings & Celebration',

    quote:
      '"With hearts full of joy and gratitude, we invite you to share in the most beautiful day of our lives. Your presence, love, and blessings will make our celebration truly unforgettable."',

    cardTitle: 'Our Families',

    brideLabel: "Bride's Family",
    brideFamily: 'Suman Mandanna & Madan Mandanna',

    groomLabel: "Groom's Family",
    groomFamily: 'Govardhan Rao Deverakonda & Madhavi Deverakonda',

    contactBtn: 'Send Your Wishes',

    card2Title: 'Join Our Celebration',

    card2Desc1:
      'We are excited to celebrate this special occasion with our beloved family and friends. Your presence will fill our hearts with happiness and create memories to cherish forever.',

    card2Desc2:
      'Whether you are traveling from near or far, we look forward to welcoming you with warmth, laughter, and joyful festivities.',

    card2Footer: 'Let’s Create Beautiful Memories Together',

    whatsappMessageBride:
      'Dear Rashmika, congratulations on your wedding! Wishing you a lifetime of love, happiness, and togetherness.',

    whatsappMessageGroom:
      'Dear Vijay, congratulations on your wedding! Wishing you both endless joy, laughter, and a wonderful journey ahead.',
  },

  te: {
    subtitle: 'ప్రేమతో',
    title: 'ఆశీస్సులు & ఆనందోత్సవం',

    quote:
      '"ప్రేమ, ఆనందం మరియు కృతజ్ఞతలతో నిండిన మా హృదయాలతో, మా జీవితంలోని ఈ అత్యంత ప్రత్యేకమైన రోజును మీతో కలిసి జరుపుకోవాలని ఆహ్వానిస్తున్నాము. మీ రాక మరియు ఆశీస్సులు మా ఆనందాన్ని మరింత రెట్టింపు చేస్తాయి."',

    cardTitle: 'మా కుటుంబ సభ్యులు',

    brideLabel: 'వధువు తరపున',
    brideFamily: 'సుమన్ మందన్న & మదన్ మందన్న',

    groomLabel: 'వరుడి తరపున',
    groomFamily: 'గోవర్ధన్ రావు దేవరకొండ & మాధవి దేవరకొండ',

    contactBtn: 'మీ శుభాకాంక్షలు పంపండి',

    card2Title: 'మా ఆనంద వేడుకలో భాగస్వాములు కండి',

    card2Desc1:
      'ఈ శుభ సందర్భాన్ని మా కుటుంబ సభ్యులు మరియు స్నేహితులతో కలిసి జరుపుకోవడం మా అదృష్టంగా భావిస్తున్నాము. మీ రాక మా ఆనందాన్ని మరింత పెంచుతుంది.',

    card2Desc2:
      'మీరు ఎక్కడి నుండైనా వచ్చినా, ప్రేమ, నవ్వులు మరియు ఆనందంతో మిమ్మల్ని ఆహ్వానించడానికి మేము ఎదురుచూస్తున్నాము.',

    card2Footer: 'కలిసి అందమైన జ్ఞాపకాలను సృష్టిద్దాం',

    whatsappMessageBride:
      'ప్రియమైన రష్మిక, మీ వివాహానికి హృదయపూర్వక శుభాకాంక్షలు. ప్రేమ, ఆనందం మరియు సంతోషాలతో నిండిన జీవితాన్ని కోరుకుంటున్నాము.',

    whatsappMessageGroom:
      'ప్రియమైన విజయ్, మీ వివాహానికి హృదయపూర్వక శుభాకాంక్షలు. మీ ఇద్దరి జీవితంలో ఎల్లప్పుడూ ప్రేమ, ఆనందం మరియు విజయాలు నిండాలని కోరుకుంటున్నాము.',
  }
};

export default function ContactSection({ lang }) {
  const t = texts[lang] || texts.te;
  
  const msgBride = encodeURIComponent(t.whatsappMessageBride);
  const msgGroom = encodeURIComponent(t.whatsappMessageGroom);

  return (
    <section
      id="contact"
      className="py-24 px-6 bg-white dark:bg-[#1a1715] transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="text-xs uppercase font-sans tracking-[0.25em] text-gold-dark dark:text-gold font-semibold block mb-3">
            {t.subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-luxury-charcoal dark:text-ivory-light mb-4">
            {t.title}
          </h2>
          <div className="w-12 h-[1px] bg-gold dark:bg-gold-light mx-auto"></div>
        </div>

        {/* Warm Invitation Message */}
        <div className="text-center max-w-xl mx-auto mb-16">
          <Heart className="w-6 h-6 text-gold mx-auto mb-4 animate-pulse-slow fill-gold/10" />
          <p className="font-elegant text-xl italic text-luxury-charcoal/80 dark:text-ivory-dark leading-relaxed">
            {t.quote}
          </p>
        </div>

        {/* Centered layout - Two Cards */}
        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Card 1: Family Contact Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="p-8 rounded-2xl bg-ivory-light/60 dark:bg-luxury-slate/40 border border-gold-light/20 dark:border-gold-dark/15 shadow-md flex flex-col justify-between"
          >
            <div>
              <h3 className="font-elegant text-2xl font-light text-gold-dark dark:text-gold mb-6 pb-3 border-b border-gold-light/30 dark:border-gold-dark/20">
                {t.cardTitle}
              </h3>
              
              <div className="space-y-6">
                {/* Bride's Family */}
                <div>
                  <h4 className="text-xs uppercase font-sans tracking-[0.2em] text-gold-dark dark:text-gold font-semibold mb-2">
                    {t.brideLabel}
                  </h4>
                  <p className="text-base font-elegant text-luxury-charcoal/80 dark:text-ivory-light mb-2">
                    {t.brideFamily}
                  </p>
                  <a
                    href={`https://wa.me/9705870038?text=${msgBride}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-sans tracking-wide text-luxury-charcoal/70 dark:text-ivory-dark hover:text-gold-dark dark:hover:text-gold transition-colors duration-200 font-sans"
                  >
                    <Phone className="w-3.5 h-3.5 text-gold-dark dark:text-gold" />
                    <span>{t.contactBtn}</span>
                  </a>
                </div>

                {/* Groom's Family */}
                <div>
                  <h4 className="text-xs uppercase font-sans tracking-[0.2em] text-gold-dark dark:text-gold font-semibold mb-2">
                    {t.groomLabel}
                  </h4>
                  <p className="text-base font-elegant text-luxury-charcoal/80 dark:text-ivory-light mb-2">
                    {t.groomFamily}
                  </p>
                  <a
                    href={`https://wa.me/9705870038?text=${msgGroom}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 text-xs font-sans tracking-wide text-luxury-charcoal/70 dark:text-ivory-dark hover:text-gold-dark dark:hover:text-gold transition-colors duration-200 font-sans"
                  >
                    <Phone className="w-3.5 h-3.5 text-gold-dark dark:text-gold" />
                    <span>{t.contactBtn}</span>
                  </a>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Card 2: Accommodations and Travel details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="p-8 rounded-2xl bg-ivory-light/60 dark:bg-luxury-slate/40 border border-gold-light/20 dark:border-gold-dark/15 shadow-md flex flex-col justify-between"
          >
            <div>
              <h3 className="font-elegant text-2xl font-light text-gold-dark dark:text-gold mb-6 pb-3 border-b border-gold-light/30 dark:border-gold-dark/20 flex items-center space-x-2">
                <Info className="w-5 h-5 text-gold-dark dark:text-gold shrink-0 animate-pulse" />
                <span>{t.card2Title}</span>
              </h3>
              
              <p className="text-sm leading-relaxed text-luxury-charcoal/70 dark:text-ivory-dark/70 mb-6 font-sans">
                {t.card2Desc1}
              </p>

              <p className="text-sm leading-relaxed text-luxury-charcoal/70 dark:text-ivory-dark/70 font-sans">
                {t.card2Desc2}
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-gold-light/30 dark:border-gold-dark/20 text-center font-sans">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold-dark dark:text-gold font-bold">
                {t.card2Footer}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
