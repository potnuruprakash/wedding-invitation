import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin } from 'lucide-react';

const localizedEvents = {
  en: {
    subtitle: 'Wedding Schedule',
    title: 'Wedding Events',
    items: [
      {
        title: 'Engagement Ceremony',
        date: 'Thursday, October 22, 2026',
        time: '6:00 PM - 9:00 PM',
        venue: 'Novotel Hotel, Visakhapatnam',
        desc: 'A joyful evening where the families come together to celebrate the engagement of Vijay and Rashmika.',
      },
      {
        title: 'Mehendi Ceremony',
        date: 'Friday, October 23, 2026',
        time: '10:00 AM - 1:00 PM',
        venue: 'Novotel Hotel, Visakhapatnam',
        desc: 'A colorful celebration filled with beautiful mehendi designs, music, laughter, and family traditions.',
      },
      {
        title: 'Wedding Ceremony',
        date: 'Saturday, October 24, 2026',
        time: '10:30 AM - 12:30 PM',
        venue: 'Novotel Hotel, Visakhapatnam',
        desc: 'Join us as Vijay and Rashmika exchange vows and begin their new journey together.',
      },
      {
        title: 'Reception',
        date: 'Saturday, October 24, 2026',
        time: '7:00 PM onwards',
        venue: 'Novotel Hotel, Visakhapatnam',
        desc: 'Celebrate the newlyweds with dinner, music, and an evening filled with joy and unforgettable memories.',
      },
    ]
  },

  te: {
    subtitle: 'వేడుకల షెడ్యూల్',
    title: 'వివాహ వేడుకలు',
    items: [
      {
        title: 'నిశ్చితార్థ వేడుక',
        date: 'గురువారం, అక్టోబర్ 22, 2026',
        time: 'సాయంత్రం 6:00 - రాత్రి 9:00',
        venue: 'నోవోటెల్ హోటల్, విశాఖపట్నం',
        desc: 'విజయ్ మరియు రష్మిక నిశ్చితార్థాన్ని కుటుంబ సభ్యులు మరియు స్నేహితులతో కలిసి ఆనందంగా జరుపుకునే వేడుక.',
      },
      {
        title: 'మెహందీ వేడుక',
        date: 'శుక్రవారం, అక్టోబర్ 23, 2026',
        time: 'ఉదయం 10:00 - మధ్యాహ్నం 1:00',
        venue: 'నోవోటెల్ హోటల్, విశాఖపట్నం',
        desc: 'అందమైన మెహందీ అలంకరణలు, సంగీతం మరియు సంప్రదాయాలతో కూడిన రంగుల వేడుక.',
      },
      {
        title: 'వివాహ మహోత్సవం',
        date: 'శనివారం, అక్టోబర్ 24, 2026',
        time: 'ఉదయం 10:30 - మధ్యాహ్నం 12:30',
        venue: 'నోవోటెల్ హోటల్, విశాఖపట్నం',
        desc: 'విజయ్ మరియు రష్మిక వివాహ బంధంతో ఒక్కటవుతున్న ఈ శుభ వేడుకకు మీ అందరినీ ఆహ్వానిస్తున్నాము.',
      },
      {
        title: 'వివాహ విందు',
        date: 'శనివారం, అక్టోబర్ 24, 2026',
        time: 'సాయంత్రం 7:00 నుండి',
        venue: 'నోవోటెల్ హోటల్, విశాఖపట్నం',
        desc: 'నూతన వధూవరులను ఆశీర్వదిస్తూ సంగీతం, విందు మరియు ఆనందోత్సాహాలతో కూడిన ప్రత్యేక సాయంత్రం.',
      },
    ]
  }
};
export default function EventsSection({ lang }) {
  const t = localizedEvents[lang] || localizedEvents.te;

  return (
    <section
      id="events"
      className="py-24 px-6 bg-ivory-light dark:bg-[#151311] transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <span className="text-xs uppercase font-sans tracking-[0.25em] text-gold-dark dark:text-gold font-semibold block mb-3">
            {t.subtitle}
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-luxury-charcoal dark:text-ivory-light mb-4">
            {t.title}
          </h2>
          <div className="w-12 h-[1px] bg-gold dark:bg-gold-light mx-auto"></div>
        </div>

        {/* Timeline Container */}
        <div className="relative">
          {/* Vertical central line: centered on desktop, left-aligned on mobile */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-[1px] bg-gold-light/60 dark:bg-gold-dark/40 -translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-16">
            {t.items.map((event, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div
                  key={event.title}
                  className={`relative flex flex-col md:flex-row items-start ${
                    isEven ? '' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Content Card */}
                  <div
                    className={`w-full md:w-1/2 flex pl-10 md:pl-0 ${
                      isEven ? 'md:justify-end md:pr-12' : 'md:justify-start md:pl-12'
                    }`}
                  >
                    <motion.div
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-100px' }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      className={`w-full p-8 rounded-xl bg-white/70 dark:bg-luxury-slate/70 backdrop-blur-sm shadow-md border border-gold-light/20 dark:border-gold-dark/15 ${
                        isEven ? 'md:text-right' : 'md:text-left'
                      } text-left`}
                    >
                      <h3 className="font-elegant text-2xl font-light text-gold-dark dark:text-gold mb-3">
                        {event.title}
                      </h3>

                      <div
                        className={`flex flex-col space-y-2 text-xs font-sans font-semibold tracking-wider text-luxury-charcoal/80 dark:text-ivory-dark mb-4 ${
                          isEven ? 'md:items-end' : 'md:items-start'
                        }`}
                      >
                        <span className="flex items-center space-x-1.5">
                          <Calendar className="w-3.5 h-3.5 text-gold-dark dark:text-gold shrink-0" />
                          <span>{event.date}</span>
                        </span>
                        <span className="flex items-center space-x-1.5">
                          <Clock className="w-3.5 h-3.5 text-gold-dark dark:text-gold shrink-0" />
                          <span>{event.time}</span>
                        </span>
                        <span className="flex items-center space-x-1.5">
                          <MapPin className="w-3.5 h-3.5 text-gold-dark dark:text-gold shrink-0" />
                          <span>{event.venue}</span>
                        </span>
                      </div>

                      <p className="text-sm leading-relaxed text-luxury-charcoal/70 dark:text-ivory-dark/70">
                        {event.desc}
                      </p>
                    </motion.div>
                  </div>

                  {/* Empty placeholder to fill the other side on desktop */}
                  <div className="hidden md:block w-1/2"></div>

                  {/* Timeline Node Point (perfectly centered on line) */}
                  <div className="absolute left-4 md:left-1/2 top-8 md:top-1/2 transform -translate-x-1/2 md:-translate-y-1/2 flex items-center justify-center z-10">
                    <div className="w-5 h-5 rounded-full bg-gold border-4 border-ivory-light dark:border-luxury-charcoal shadow-sm flex items-center justify-center">
                      <div className="w-1.5 h-1.5 rounded-full bg-white dark:bg-luxury-charcoal"></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
