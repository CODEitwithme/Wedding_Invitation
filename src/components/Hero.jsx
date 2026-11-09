import React from 'react';
import { ChevronDown, Calendar, Clock, Sparkles } from 'lucide-react';
import { ModernLogo } from './ModernLogo';

export const Hero = ({ t, lang }) => {
  const andText = t.common?.and || (lang === 'mr' ? 'आणि' : '&');
  const invocationText = t.hero?.invocation || t.common?.shreeGanesh || '॥ श्री गणेशाय नमः ॥';
  const scrollText = t.hero?.scrollDown || (lang === 'mr' ? 'खाली पहा' : 'Scroll Down');

  return (
    <section 
      id="hero" 
      className="relative min-h-[100dvh] h-[100dvh] flex flex-col justify-between items-center overflow-hidden pt-16 sm:pt-20 pb-4 sm:pb-7"
    >
      
      {/* Background Image with Royal Maroon Luxury Vignette */}
      <div className="absolute inset-0 z-0">
        <picture className="w-full h-full block">
          {/* Desktop / Tablet Landscape */}
          <source
            media="(min-width: 768px)"
            srcSet={t.hero.bgImageDesktop || "/Photo/Traditional/traditional-3.jpg"}
          />
          {/* Mobile Full Portrait */}
          <img
            src={t.hero.bgImageMobile || "/Photo/Traditional/traditional-2.jpg"}
            alt={`${t.hero.bride} ${andText} ${t.hero.groom}`}
            className="w-full h-full object-cover object-[50%_15%] sm:object-[50%_18%] filter contrast-[103%]"
            loading="eager"
            fetchPriority="high"
          />
        </picture>

        {/* Soft Fluid Luxury Vignette - Blends seamlessly into Header & Countdown */}
        <div className="absolute top-0 inset-x-0 h-[48%] bg-gradient-to-b from-[#180306]/85 via-[#180306]/40 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-[38%] bg-gradient-to-t from-[#2B070C] via-[#2B070C]/55 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#180306]/15 to-[#180306]/55 pointer-events-none" />
      </div>

      {/* Decorative Royal Palace Jharokha Arch Framing */}
      <div className="absolute inset-2.5 top-14 sm:top-18 sm:inset-6 border border-[#D4AF37]/30 rounded-[28px] sm:rounded-[44px] pointer-events-none z-10 flex flex-col justify-between p-3 sm:p-5">
        <div className="flex justify-between items-center text-[#F3E5AB]/80 text-xs font-serif">
          <span className="text-[#D4AF37] text-[10px]">❖</span>
          <span className="tracking-[0.25em] sm:tracking-[0.35em] uppercase text-[9px] sm:text-xs font-semibold">
            {invocationText}
          </span>
          <span className="text-[#D4AF37] text-[10px]">❖</span>
        </div>
        <div className="flex justify-between items-center text-[#D4AF37]/50 text-xs">
          <span>❖</span>
          <span>❖</span>
        </div>
      </div>

      {/* TOP ZONE: Royal Typography in Foliage Space (Above the couple's faces) */}
      <div className="relative z-20 text-center text-[#FAF6F0] px-3 sm:px-4 max-w-3xl mx-auto w-full flex flex-col items-center shrink-0 pt-1 sm:pt-2">
        
        {/* Modern Luxury Monogram Crest */}
        <div className="relative mb-2.5">
          <ModernLogo size="md" lang={lang} theme="dark" />
        </div>

        {/* Subtitle / Tagline Badge */}
        <div className="flex items-center justify-center gap-2 mb-1.5">
          <div className="h-[1px] w-6 sm:w-12 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <p className="text-[10px] sm:text-xs tracking-[0.28em] uppercase text-[#F3E5AB] font-calligraphy font-semibold drop-shadow">
            {t.hero.tagline}
          </p>
          <div className="h-[1px] w-6 sm:w-12 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Event Seal Pill */}
        <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#3E0A14]/85 backdrop-blur-md border border-[#D4AF37]/60 text-[10px] sm:text-xs text-[#F3E5AB] font-semibold tracking-wider mb-2 shadow-[0_2px_15px_rgba(0,0,0,0.3)] font-calligraphy">
          <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
          <span>{t.hero.eventTitle}</span>
          <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
        </div>

        {/* Couple Names in Royal Calligraphy Style */}
        <div className="relative mb-1">
          <h1 className="font-calligraphy text-3xl xs:text-4xl sm:text-6xl md:text-7xl leading-[1.15] text-[#FFFDF9] drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)] font-bold tracking-normal">
            <span>{t.hero.bride}</span>
            <span className="text-[#F3E5AB] font-light text-xl xs:text-2xl sm:text-4xl md:text-5xl mx-2 sm:mx-3 font-calligraphy">
              {andText}
            </span>
            <span>{t.hero.groom}</span>
          </h1>

          {/* Calligraphic Flourish Swash Ribbon */}
          <div className="flex justify-center -mt-1 sm:-mt-1.5 opacity-85">
            <svg viewBox="0 0 300 35" className="w-36 sm:w-52 h-4 sm:h-6 text-[#D4AF37]" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 18 C65 34 110 5 150 18 C190 31 235 2 280 18 C250 34 205 32 150 18 C95 4 48 5 20 18 Z" fill="currentColor" fillOpacity="0.85" />
              <circle cx="150" cy="18" r="3.5" fill="#F3E5AB" stroke="#D4AF37" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

      </div>

      {/* MIDDLE ZONE: 100% UNOBSTRUCTED FOR THE COUPLE'S FACES */}
      <div className="flex-1 w-full min-h-[120px] sm:min-h-[200px] pointer-events-none" aria-hidden="true" />

      {/* BOTTOM ZONE: Auspicious Date, Time & Scroll Indicator (Below their faces) */}
      <div className="relative z-20 text-center text-[#FAF6F0] px-4 max-w-xl mx-auto w-full flex flex-col items-center shrink-0">
        
        {/* Date & Time Glassmorphic Badge */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-4 px-4 sm:px-6 py-2 rounded-full bg-[#200509]/85 backdrop-blur-md border border-[#D4AF37]/50 text-xs sm:text-sm font-medium text-[#F3E5AB] shadow-[0_4px_25px_rgba(0,0,0,0.5)] mb-2.5 sm:mb-4 font-body-calligraphy">
          <div className="flex items-center gap-1.5">
            <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.hero.dateDay} {t.hero.dateYear}</span>
          </div>
          <span className="w-1 h-1 bg-[#D4AF37] rounded-full hidden xs:inline-block"></span>
          <div className="flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{t.hero.time}</span>
          </div>
        </div>

        {/* Bouncing Scroll Down Chevron */}
        <div>
          <a
            href="#story"
            className="inline-flex flex-col items-center text-[#F3E5AB]/90 hover:text-white transition-colors cursor-pointer group"
            aria-label={scrollText}
          >
            <span className="text-[10px] sm:text-[11px] tracking-[0.25em] uppercase mb-1 text-[#F3E5AB] font-serif font-semibold group-hover:scale-105 transition-transform">
              {scrollText}
            </span>
            <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-[#D4AF37]/60 flex items-center justify-center bg-[#4A0E17]/60 backdrop-blur-sm animate-bounce shadow-md">
              <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-[#D4AF37]" />
            </div>
          </a>
        </div>

      </div>

    </section>
  );
};

export default Hero;
