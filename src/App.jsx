import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import CoupleSection from './components/CoupleSection';
import EventsSection from './components/EventsSection';
import VenueSection from './components/VenueSection';
import GallerySection from './components/GallerySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

export default function App() {
  const [lang, setLang] = useState('te'); // 'te' (Telugu) or 'en' (English)

  return (
    <div className="relative min-h-screen flex flex-col">
      <Navbar lang={lang} setLang={setLang} />
      <main className="flex-grow">
        <HeroSection lang={lang} />
        <CoupleSection lang={lang} />
        <EventsSection lang={lang} />
        <VenueSection lang={lang} />
        <GallerySection lang={lang} />
        <ContactSection lang={lang} />
      </main>
      <Footer lang={lang} />
    </div>
  );
}
