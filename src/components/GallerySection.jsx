import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react';

const localizedContent = {
  en: {
    subtitle: 'Moments',
    title: 'Our Gallery',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
        title: 'The Ceremony Setting',
      },
      {
        src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800',
        title: 'Ring Details',
      },
      {
        src: 'https://images.unsplash.com/photo-1532408840957-434030740528?auto=format&fit=crop&q=80&w=800',
        title: 'Tuscan Hills & Vines',
      },
      {
        src: 'https://images.unsplash.com/photo-1519225495810-7517c520237a?auto=format&fit=crop&q=80&w=800',
        title: 'Reception Banquet Table',
      },
      {
        src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=800',
        title: 'Floral Detail & Cake',
      },
      {
        src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=800',
        title: 'A Walk in the Gardens',
      },
    ]
  },
  te: {
    subtitle: 'మధుర జ్ఞాపకాలు',
    title: 'మా ఫోటో గ్యాలరీ',
    images: [
      {
        src: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
        title: 'వివాహ వేదిక సిద్ధం',
      },
      {
        src: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800',
        title: 'ఉంగరాల ముచ్చట',
      },
      {
        src: 'https://images.unsplash.com/photo-1532408840957-434030740528?auto=format&fit=crop&q=80&w=800',
        title: 'టుస్కానీ అందాలు',
      },
      {
        src: 'https://images.unsplash.com/photo-1519225495810-7517c520237a?auto=format&fit=crop&q=80&w=800',
        title: 'విందు అలంకరణ',
      },
      {
        src: 'https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=800',
        title: 'పుష్పాలంకరణ మరియు కేక్',
      },
      {
        src: 'https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?auto=format&fit=crop&q=80&w=800',
        title: 'తోటలో విహారం',
      },
    ]
  }
};

export default function GallerySection({ lang }) {
  const t = localizedContent[lang] || localizedContent.te;
  const [selectedIdx, setSelectedIdx] = useState(null);

  const openLightbox = (idx) => setSelectedIdx(idx);
  const closeLightbox = () => setSelectedIdx(null);

  const prevImage = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev === 0 ? t.images.length - 1 : prev - 1));
  };

  const nextImage = (e) => {
    e.stopPropagation();
    setSelectedIdx((prev) => (prev === t.images.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="gallery"
      className="py-24 px-6 bg-ivory-light dark:bg-[#151311] transition-colors duration-500 overflow-hidden"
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

        {/* Gallery Grid */}
        <div className="grid grid-cols-4 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6">
          {t.images.map((img, idx) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onClick={() => openLightbox(idx)}
              className="group relative cursor-pointer overflow-hidden rounded-md md:rounded-xl bg-white dark:bg-luxury-slate border border-gold-light/20 dark:border-gold-dark/10 shadow-md aspect-[4/3]"
            >
              <img
                src={img.src}
                alt={img.title}
                className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out filter brightness-[0.95] group-hover:brightness-100"
                loading="lazy"
              />

              {/* Elegant Hover Overlay */}
              <div className="absolute inset-0 bg-luxury-charcoal/30 dark:bg-luxury-charcoal/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="text-center p-1 md:p-4 w-full">
                  <ZoomIn className="w-4 h-4 md:w-8 md:h-8 text-white mx-auto mb-1 md:mb-2 opacity-80" />
                  <span className="text-[10px] md:text-xl text-white font-elegant tracking-wider block truncate px-1">
                    {img.title}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-luxury-charcoal/95 backdrop-blur-md px-4"
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 text-white/70 hover:text-white p-2 rounded-full border border-white/20 hover:border-white/40 bg-white/5 transition-all duration-200"
              aria-label="Close Lightbox"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Prev Image */}
            <button
              onClick={prevImage}
              className="absolute left-6 text-white/70 hover:text-white p-2 rounded-full border border-white/20 hover:border-white/40 bg-white/5 transition-all duration-200"
              aria-label="Previous Image"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Active Image */}
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 120 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl max-h-[80vh] flex flex-col items-center"
            >
              <img
                src={t.images[selectedIdx].src}
                alt={t.images[selectedIdx].title}
                className="w-full max-h-[75vh] object-contain rounded border border-white/10 shadow-2xl"
              />
              <span className="text-white/80 font-elegant text-lg tracking-wide mt-4 text-center block">
                {t.images[selectedIdx].title}
              </span>
            </motion.div>

            {/* Next Image */}
            <button
              onClick={nextImage}
              className="absolute right-6 text-white/70 hover:text-white p-2 rounded-full border border-white/20 hover:border-white/40 bg-white/5 transition-all duration-200"
              aria-label="Next Image"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
