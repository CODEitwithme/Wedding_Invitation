import React, { useState, useEffect, memo } from 'react';
import { Menu, X, Sparkles, Globe, Volume2, VolumeX } from 'lucide-react';
import { triggerAkshataShower } from '../utils/confetti';
import { ModernLogo } from './ModernLogo';

export const Header = memo(({ lang, setLang, t, isPlaying, toggleMusic }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const next = window.scrollY > 30;
        setIsScrolled((prev) => (prev !== next ? next : prev));
        ticking = false;
      });
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleLanguage = () => {
    setLang(lang === 'mr' ? 'en' : 'mr');
  };

  const navLinks = [
    { href: "#story", label: t.nav.story },
    { href: "#details", label: t.nav.details },
    { href: "#venue", label: t.nav.venue },
    { href: "#gallery", label: t.nav.gallery },
  ];

  const flowerText = t.common?.flowerBtn || t.flowerBtn || 'अक्षता 🌸';
  const musicPauseText = t.common?.musicPause || t.musicPause || 'Pause Music';
  const musicPlayText = t.common?.musicPlay || t.musicPlay || 'Play Music';
  const andText = t.common?.and || (lang === 'mr' ? 'आणि' : '&');
  const brandName = t.common?.brandName || (lang === 'mr' ? 'ऋतबंध' : 'Rutabandha');
  const subhaVivahText = t.common?.subhaVivah || t.hero?.eventTitle || '॥ शुभविवाह ॥';

  return (
    <header 
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-[#220408]/85 backdrop-blur-xl border-b border-[#D4AF37]/25 shadow-[0_8px_30px_rgba(0,0,0,0.45)] py-1.5 sm:py-2'
          : 'bg-gradient-to-b from-black/85 via-black/40 to-transparent border-transparent py-2.5 sm:py-3.5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6">
        <div className="flex justify-between items-center gap-2 h-12 sm:h-14">
          
          {/* Modern Luxury Monogram & Couple Typography */}
          <a
            href="#hero"
            className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer min-w-0"
          >
            <ModernLogo size="sm" lang={lang} theme="dark" className="shrink-0" />

            <div className="flex flex-col min-w-0">
              <span className="font-calligraphy text-xs xs:text-sm sm:text-base font-bold tracking-wide text-[#FFFDF9] group-hover:text-[#F3E5AB] transition-colors leading-tight drop-shadow-sm truncate">
                <span className="text-[#F3E5AB]">{brandName}</span>
                <span className="mx-1 text-[#D4AF37]/80 font-normal">•</span>
                <span>{t.hero.bride} {andText} {t.hero.groom}</span>
              </span>
              <span className="text-[8px] sm:text-[9px] uppercase tracking-[0.12em] sm:tracking-[0.22em] text-[#D4AF37] font-semibold truncate">
                {subhaVivahText}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex space-x-4 lg:space-x-7 items-center shrink-0">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#EADFC9] hover:text-[#F3E5AB] font-medium transition-colors tracking-wider lg:tracking-widest text-xs uppercase relative py-1 group/link whitespace-nowrap"
              >
                <span>{link.label}</span>
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] transition-all duration-300 group-hover/link:w-full" />
              </a>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-1 xs:space-x-1.5 sm:space-x-2.5 shrink-0">
            {/* Music Toggle */}
            <button
              onClick={toggleMusic}
              className={`p-2 rounded-full border transition-all cursor-pointer flex items-center justify-center backdrop-blur-md ${
                isPlaying 
                  ? 'bg-[#D4AF37]/25 border-[#D4AF37] text-[#F3E5AB] shadow-[0_0_14px_rgba(212,175,55,0.45)] animate-pulse' 
                  : 'bg-white/10 border-white/20 text-[#EADFC9] hover:bg-white/20 hover:border-[#D4AF37]/50'
              }`}
              title={isPlaying ? musicPauseText : musicPlayText}
              aria-label="Toggle Shehnai Music"
            >
              {isPlaying ? <Volume2 className="w-4 h-4 text-[#D4AF37]" /> : <VolumeX className="w-4 h-4 opacity-75" />}
            </button>

            {/* Shower Petals */}
            <button
              onClick={triggerAkshataShower}
              className="flex items-center gap-1.5 p-2 sm:px-3 sm:py-1.5 rounded-full bg-gradient-to-r from-[#4A0E17]/90 to-[#6B1422]/90 text-[#F3E5AB] border border-[#D4AF37]/60 text-xs font-semibold hover:border-[#D4AF37] hover:shadow-[0_0_12px_rgba(212,175,55,0.35)] transition-all cursor-pointer active:scale-95 backdrop-blur-md whitespace-nowrap"
              title={flowerText}
              aria-label={flowerText}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37] shrink-0" />
              <span className="hidden sm:inline text-xs">{flowerText}</span>
            </button>

            {/* Language Switch */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-[#D4AF37]/50 text-xs font-bold text-[#FFFDF9] hover:border-[#D4AF37] transition-all cursor-pointer shadow-sm active:scale-95 backdrop-blur-md whitespace-nowrap"
              title={lang === 'mr' ? 'Switch to English' : 'मराठीत पहा'}
            >
              <Globe className="w-3 h-3 text-[#D4AF37] shrink-0" />
              <span className="text-[11px] sm:text-xs">{lang === 'mr' ? 'EN' : 'मराठी'}</span>
            </button>

            {/* Mobile Menu Dropdown Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#FFFDF9] focus:outline-none p-1.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-4 h-4 text-[#D4AF37]" /> : <Menu className="w-4 h-4 text-[#FFFDF9]" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#1C0306]/96 border-b border-[#D4AF37]/30 px-6 py-4 space-y-3 backdrop-blur-2xl animate-in slide-in-from-top-2 duration-300 shadow-2xl max-h-[calc(100dvh-4rem)] overflow-y-auto">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#FAF6F0] hover:text-[#D4AF37] font-medium tracking-wider text-sm py-2 border-b border-white/5 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
});

export default Header;
