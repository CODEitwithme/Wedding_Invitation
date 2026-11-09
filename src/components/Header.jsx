import React, { useState } from 'react';
import { Menu, X, Sparkles, Globe, Volume2, VolumeX } from 'lucide-react';
import { triggerAkshataShower } from '../utils/confetti';

export const Header = ({ lang, setLang, t, isPlaying, toggleMusic }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
  const subhaVivahText = t.common?.subhaVivah || t.hero?.eventTitle || '॥ शुभविवाह ॥';

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-[#2B070C]/92 backdrop-blur-md border-b border-[#D4AF37]/35 transition-all duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.35)]">
      <div className="max-w-6xl mx-auto px-3 sm:px-6">
        <div className="flex justify-between items-center h-14 sm:h-18">
          
          {/* Logo / Monogram */}
          <a
            href="#hero"
            className="flex items-center gap-2 group cursor-pointer"
          >
            <div className="w-9 h-9 sm:w-11 sm:h-11 rounded-full border border-[#D4AF37]/80 overflow-hidden bg-[#FFFDF9] shadow-[0_2px_12px_rgba(212,175,55,0.3)] group-hover:scale-105 transition-all p-0.5 shrink-0">
              <img
                src={t.logo}
                alt={`${t.hero.bride} ${andText} ${t.hero.groom}`}
                className="w-full h-full object-contain rounded-full mix-blend-multiply"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-sm sm:text-base font-bold tracking-wide text-[#FFFDF9] group-hover:text-[#F3E5AB] transition-colors leading-tight">
                {t.hero.bride} {andText} {t.hero.groom}
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-[#D4AF37] font-semibold">
                {subhaVivahText}
              </span>
            </div>
          </a>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-7 items-center">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[#EADFC9] hover:text-[#F3E5AB] font-medium transition-colors tracking-widest text-xs uppercase"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center space-x-1.5 sm:space-x-3">
            {/* Music Toggle */}
            <button
              onClick={toggleMusic}
              className={`p-2 rounded-full border transition-all cursor-pointer flex items-center justify-center ${
                isPlaying 
                  ? 'bg-[#D4AF37]/20 border-[#D4AF37] text-[#F3E5AB] shadow-[0_0_12px_rgba(212,175,55,0.4)] animate-pulse' 
                  : 'bg-white/5 border-white/20 text-[#EADFC9] hover:bg-white/10'
              }`}
              title={isPlaying ? musicPauseText : musicPlayText}
              aria-label="Toggle Shehnai Music"
            >
              {isPlaying ? <Volume2 className="w-4 h-4 text-[#D4AF37]" /> : <VolumeX className="w-4 h-4 opacity-70" />}
            </button>

            {/* Shower Petals */}
            <button
              onClick={triggerAkshataShower}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-[#4A0E17] text-[#F3E5AB] border border-[#D4AF37]/60 text-xs font-semibold hover:bg-[#5C131E] hover:border-[#D4AF37] hover:shadow-[0_0_10px_rgba(212,175,55,0.3)] transition-all cursor-pointer active:scale-95"
              title={flowerText}
            >
              <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span className="hidden xs:inline text-[11px] sm:text-xs">{flowerText}</span>
            </button>

            {/* Language Switch */}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/10 border border-[#D4AF37]/50 text-xs font-bold text-[#FFFDF9] hover:bg-white/20 hover:border-[#D4AF37] transition-all cursor-pointer shadow-sm active:scale-95"
              title={lang === 'mr' ? 'Switch to English' : 'मराठीत पहा'}
            >
              <Globe className="w-3 h-3 text-[#D4AF37]" />
              <span className="text-[11px] sm:text-xs">{lang === 'mr' ? 'EN' : 'मराठी'}</span>
            </button>

            {/* Mobile Menu Dropdown Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-[#FFFDF9] focus:outline-none p-1.5 rounded-lg hover:bg-white/10 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#D4AF37]" /> : <Menu className="w-5 h-5 text-[#FFFDF9]" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#2B070C]/98 border-b border-[#D4AF37]/30 px-6 py-4 space-y-3 backdrop-blur-xl animate-in slide-in-from-top-2 duration-200">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block text-[#FAF6F0] hover:text-[#D4AF37] font-medium tracking-wider text-sm py-2 border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
};
