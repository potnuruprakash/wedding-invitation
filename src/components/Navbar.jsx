import React, { useState, useEffect } from 'react';
import { Menu, X, Sun, Moon, Heart } from 'lucide-react';

export default function Navbar({ lang, setLang }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    // Check local storage or system preference for dark mode
    if (localStorage.theme === 'dark' || (!('theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      setIsDarkMode(true);
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      setIsDarkMode(false);
    }

    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleDarkMode = () => {
    if (isDarkMode) {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      localStorage.theme = 'light';
      setIsDarkMode(false);
    } else {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
      localStorage.theme = 'dark';
      setIsDarkMode(true);
    }
  };

  const toggleLanguage = () => {
    setLang((prev) => (prev === 'en' ? 'te' : 'en'));
  };

  const navLinks = lang === 'en' 
    ? [
        { name: 'Welcome', href: '#home' },
        { name: 'Couple', href: '#couple' },
        { name: 'Events', href: '#events' },
        { name: 'Venue', href: '#venue' },
        { name: 'Gallery', href: '#gallery' },
        { name: 'Contact', href: '#contact' },
      ]
    : [
        { name: 'స్వాగతం', href: '#home' },
        { name: 'వధూవరులు', href: '#couple' },
        { name: 'వేడుకలు', href: '#events' },
        { name: 'వేదిక', href: '#venue' },
        { name: 'గ్యాలరీ', href: '#gallery' },
        { name: 'సంప్రదించండి', href: '#contact' },
      ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-ivory-light/85 dark:bg-luxury-charcoal/85 backdrop-blur-md py-4 shadow-md border-b border-gold-light/20 dark:border-gold-dark/10'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center space-x-2 text-xl font-elegant tracking-widest text-gold-dark dark:text-gold hover:opacity-80 transition-opacity">
          <span>R</span>
          <Heart className="w-3.5 h-3.5 fill-gold-dark dark:fill-gold text-gold-dark dark:text-gold animate-pulse-slow" />
          <span>V</span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs tracking-widest uppercase font-sans text-luxury-charcoal/70 dark:text-ivory-dark hover:text-gold-dark dark:hover:text-gold transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
          
          {/* Language Switch */}
          <button
            onClick={toggleLanguage}
            className="px-3 py-1 font-sans text-[10px] tracking-widest uppercase border border-gold-light/40 dark:border-gold-dark/30 text-gold-dark dark:text-gold rounded-full hover:bg-gold-light/25 dark:hover:bg-gold-dark/25 transition-all duration-200 cursor-pointer font-bold"
          >
            {lang === 'en' ? 'తెలుగు' : 'English'}
          </button>

          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full border border-gold-light/40 dark:border-gold-dark/30 text-gold-dark dark:text-gold hover:bg-gold-light/20 dark:hover:bg-gold-dark/20 transition-all duration-200"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </div>

        {/* Mobile controls */}
        <div className="flex items-center space-x-3 md:hidden">
          {/* Mobile Language Switch */}
          <button
            onClick={toggleLanguage}
            className="px-2.5 py-1 font-sans text-[9px] tracking-widest uppercase border border-gold-light/40 dark:border-gold-dark/30 text-gold-dark dark:text-gold rounded-full hover:bg-gold-light/10 transition-colors font-bold"
          >
            {lang === 'en' ? 'తెలుగు' : 'EN'}
          </button>

          <button
            onClick={toggleDarkMode}
            className="p-2 rounded-full border border-gold-light/40 dark:border-gold-dark/30 text-gold-dark dark:text-gold hover:bg-gold-light/10 transition-colors"
            aria-label="Toggle dark mode"
          >
            {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
          
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-luxury-charcoal dark:text-ivory-light p-1"
            aria-label="Open menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isMenuOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 bg-ivory-light dark:bg-luxury-charcoal border-b border-gold-light/30 dark:border-gold-dark/20 shadow-lg animate-fade-in-slow">
          <div className="flex flex-col space-y-4 px-6 py-6 items-center">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-xs tracking-widest uppercase font-sans text-luxury-charcoal/80 dark:text-ivory-dark hover:text-gold-dark dark:hover:text-gold transition-colors py-2"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
