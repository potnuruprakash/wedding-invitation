import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Navigation, Car, Shirt } from 'lucide-react';

const texts = {
  en: {
    subtitle: 'The Location',
    title: 'The Venue',
    name: 'Novotel Visakhapatnam Varun Beach',
    address: (
      <>
        Beach Road<br />
        Maharanipeta<br />
        Visakhapatnam, Andhra Pradesh, India
      </>
    ),
    desc: 'Nestled along the beautiful coastline of Visakhapatnam, Novotel Varun Beach offers breathtaking views of the Bay of Bengal. With its elegant architecture, luxurious ambiance, and world-class hospitality, it provides the perfect setting for celebrating the union of Vijay and Rashmika with family and friends.',

    parkingTitle: 'Parking & Transport',
    parkingDesc: 'Complimentary parking is available for all guests. Local transportation and cab services are easily accessible from the venue.',

    attireTitle: 'Dress Code',
    attireDesc: 'Traditional Indian attire or elegant formal wear is warmly encouraged for this special celebration.',

    mapBtn: 'Open in Google Maps',
  },

  te: {
    subtitle: 'స్థలం',
    title: 'వివాహ వేదిక',

    name: 'నోవోటెల్ వరుణ్ బీచ్, విశాఖపట్నం',

    address: (
      <>
        బీచ్ రోడ్<br />
        మహారాణిపేట<br />
        విశాఖపట్నం, ఆంధ్రప్రదేశ్, భారత్
      </>
    ),

    desc: 'బంగాళాఖాత తీరాన అద్భుతమైన సముద్ర దృశ్యాలతో వెలసిన నోవోటెల్ వరుణ్ బీచ్ విశాఖపట్నం, విజయ్ మరియు రష్మిక వివాహ వేడుకలకు అత్యంత అందమైన వేదికగా నిలుస్తోంది. విలాసవంతమైన వాతావరణం, ఆధునిక సౌకర్యాలు మరియు ఆతిథ్యంతో ఈ వేడుక మరింత ప్రత్యేకంగా మారనుంది.',

    parkingTitle: 'రవాణా మరియు పార్కింగ్',

    parkingDesc: 'అతిథుల కోసం ఉచిత పార్కింగ్ సౌకర్యం అందుబాటులో ఉంది. టాక్సీ మరియు ఇతర రవాణా సౌకర్యాలు సులభంగా లభిస్తాయి.',

    attireTitle: 'దుస్తుల శైలి',

    attireDesc: 'సాంప్రదాయ భారతీయ దుస్తులు లేదా అందమైన అధికారిక దుస్తులు ధరించి వేడుకలో పాల్గొనవలసిందిగా మనవి.',

    mapBtn: 'గూగుల్ మ్యాప్స్‌లో చూడండి',
  }
};

export default function VenueSection({ lang }) {
  const t = texts[lang] || texts.te;
  const mapUrl = "https://maps.app.goo.gl/UQGWTidMYVwHnNdv5";

  return (
    <section
      id="venue"
      className="py-24 px-6 bg-white dark:bg-[#1a1715] transition-colors duration-500 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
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

        {/* Layout Grid */}
        <div className="grid lg:grid-cols-12 gap-12 items-stretch">
          {/* Left: Venue details */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-5 flex flex-col justify-between p-8 rounded-2xl bg-ivory-light/60 dark:bg-luxury-slate/40 border border-gold-light/20 dark:border-gold-dark/15 shadow-md"
          >
            <div>
              <h3 className="font-elegant text-3xl font-light text-gold-dark dark:text-gold mb-4">
                {t.name}
              </h3>
              
              <div className="flex items-start space-x-3 mb-6">
                <MapPin className="w-5 h-5 text-gold-dark dark:text-gold shrink-0 mt-0.5" />
                <p className="text-sm leading-relaxed text-luxury-charcoal/80 dark:text-ivory-dark/80 font-sans">
                  {t.address}
                </p>
              </div>

              <p className="text-sm leading-relaxed text-luxury-charcoal/70 dark:text-ivory-dark/70 mb-8 font-sans">
                {t.desc}
              </p>

              {/* Guest Guidelines / Useful info */}
              <div className="space-y-4 pt-6 border-t border-gold-light/30 dark:border-gold-dark/20">
                <div className="flex items-start space-x-3">
                  <Car className="w-4 h-4 text-gold-dark dark:text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs uppercase font-sans tracking-wider text-gold-dark dark:text-gold font-semibold mb-1">{t.parkingTitle}</h4>
                    <p className="text-xs text-luxury-charcoal/60 dark:text-ivory-dark/60 leading-normal font-sans">
                      {t.parkingDesc}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Shirt className="w-4 h-4 text-gold-dark dark:text-gold shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-xs uppercase font-sans tracking-wider text-gold-dark dark:text-gold font-semibold mb-1">{t.attireTitle}</h4>
                    <p className="text-xs text-luxury-charcoal/60 dark:text-ivory-dark/60 leading-normal font-sans">
                      {t.attireDesc}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6">
              <a
                href={mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center space-x-2 px-6 py-3 border border-gold-dark text-gold-dark dark:border-gold dark:text-gold rounded-full font-sans text-xs tracking-widest uppercase font-semibold hover:bg-gold-dark hover:text-white dark:hover:bg-gold dark:hover:text-luxury-charcoal transition-all duration-300 w-full"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>{t.mapBtn}</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Embedded Map */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:col-span-7 rounded-2xl overflow-hidden border border-gold-light/20 dark:border-gold-dark/15 shadow-md relative min-h-[380px]"
          >
           <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3800.7184392981417!2d83.315976!3d17.7107562!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a39436d41958883%3A0xe0af48edae5bd5ea!2sNovotel%20Visakhapatnam%20Varun%20Beach!5e0!3m2!1sen!2sin!4v1781502362337!5m2!1sen!2sin"
              className="absolute inset-0 w-full h-full border-0 filter grayscale dark:invert-[90%] dark:hue-rotate-[180deg] opacity-90 transition-all duration-300"
               allowFullScreen
             loading="lazy"
             referrerPolicy="no-referrer-when-downgrade"
              title="Novotel Visakhapatnam Varun Beach Map"
></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
