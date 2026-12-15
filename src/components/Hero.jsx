import React, { memo } from 'react';
import { ChevronDown, Calendar, Clock, Sparkles } from 'lucide-react';
import { ModernLogo } from './ModernLogo';

export const Hero = memo(({ t, lang }) => {
  const andText = t.common?.and || (lang === 'mr' ? 'आणि' : '&');
  const brandName = t.common?.brandName || (lang === 'mr' ? 'ऋतबंध' : 'Ritubandh');
  const invocationText = t.hero?.invocation || t.common?.shreeGanesh || '॥ श्री गणेशाय नमः ॥';
  const scrollText = t.hero?.scrollDown || (lang === 'mr' ? 'खाली पहा' : 'Scroll Down');

  return (
    <section 
      id="hero" 
      className="relative min-h-[100dvh] flex flex-col justify-between items-center overflow-hidden pt-16 xs:pt-18 sm:pt-20 pb-20 md:pb-6 lg:justify-center lg:py-20"
    >
      
      {/* Background Image with Royal Maroon Luxury Vignette (Mobile / Tablet) */}
      <div className="absolute inset-0 z-0 lg:hidden bg-[#2B070C]">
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
            className="w-full h-full object-cover object-[40%_75%] md:object-[50%_0%] max-md:-translate-y-[10%]"
            loading="eager"
            fetchPriority="high"
            decoding="sync"
          />
        </picture>

        {/* Soft Fluid Luxury Vignette - Blends seamlessly into Header & Countdown */}
        <div className="absolute top-0 inset-x-0 h-[42%] bg-gradient-to-b from-[#180306]/85 via-[#180306]/35 to-transparent pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-[36%] bg-gradient-to-t from-[#2B070C] via-[#2B070C]/50 to-transparent pointer-events-none" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#180306]/10 to-[#180306]/45 pointer-events-none" />
      </div>

      {/* Desktop / Large Screen Velvet Backdrop */}
      <div className="hidden lg:block absolute inset-0 z-0 bg-[#1B0307]">
        <img
          src={t.hero.bgImageDesktop || "/Photo/Traditional/traditional-3.jpg"}
          alt=""
          aria-hidden="true"
          className="w-full h-full object-cover opacity-20 blur-md scale-105"
          loading="eager"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#180306]/95 via-[#250408]/85 to-[#180306]/90" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_45%,rgba(212,175,55,0.12)_0%,transparent_55%)]" />
      </div>

      {/* Decorative Royal Palace Jharokha Arch Framing */}
      <div className="absolute inset-2.5 top-16 sm:top-20 sm:inset-6 border border-[#D4AF37]/30 rounded-[28px] sm:rounded-[44px] pointer-events-none z-10 flex flex-col justify-between p-3 sm:p-5">
        <div className="flex justify-between items-center text-[#D4AF37]/60 text-xs px-1">
          <span className="text-[10px] sm:text-xs">❖</span>
          <span className="text-[10px] sm:text-xs">❖</span>
        </div>
        <div className="flex justify-between items-center text-[#D4AF37]/40 text-xs px-1">
          <span className="text-[10px] sm:text-xs">❖</span>
          <span className="text-[10px] sm:text-xs">❖</span>
        </div>
      </div>

      {/* Responsive Container: Vertical 3-zone on <lg, Asymmetric Editorial Split on lg+ */}
      <div className="relative z-20 flex-1 w-full flex flex-col justify-between items-center lg:flex-none lg:max-w-6xl lg:mx-auto lg:px-10 lg:grid lg:grid-cols-12 lg:gap-10 lg:items-center">
        {/* LEFT COLUMN ON DESKTOP / TOP & BOTTOM ZONES ON MOBILE */}
        <div className="flex-1 w-full flex flex-col justify-between items-center lg:col-span-6 lg:justify-center">
          {/* TOP ZONE: Royal Typography in Foliage Space (Safely above the couple's heads on <lg) */}
          <div className="hero-top-zone relative z-20 text-center text-[#FAF6F0] px-3 sm:px-4 max-w-3xl mx-auto w-full flex flex-col items-center shrink-0 pt-0 sm:pt-1">
            
            {/* Auspicious Shree Ganesh Invocation */}
            <div className="flex items-center justify-center gap-2 mb-1 sm:mb-1.5 lg:mb-2.5">
              <span className="text-[#D4AF37] text-[8px] sm:text-[9px]">❖</span>
              <span className="font-calligraphy tracking-[0.2em] sm:tracking-[0.28em] uppercase text-[10px] sm:text-xs font-bold text-[#F3E5AB] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
                {invocationText}
              </span>
              <span className="text-[#D4AF37] text-[8px] sm:text-[9px]">❖</span>
            </div>

            {/* Modern Luxury Monogram Crest */}
            <div className="hero-logo-wrap relative mb-1 sm:mb-2 lg:mb-3">
              <ModernLogo size="hero" lang={lang} theme="dark" />
            </div>

            {/* Subtitle / Tagline Badge */}
            <div className="flex items-center justify-center gap-2 mb-1 sm:mb-1.5 lg:mb-2">
              <div className="h-[1px] w-5 sm:w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <p className="text-[9px] xs:text-[10px] sm:text-xs tracking-[0.22em] sm:tracking-[0.28em] uppercase text-[#F3E5AB] font-calligraphy font-semibold drop-shadow">
                {t.hero.tagline}
              </p>
              <div className="h-[1px] w-5 sm:w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>

            {/* Event Seal Pill */}
            <div className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 py-0.5 rounded-full bg-[#3E0A14]/85 backdrop-blur-md border border-[#D4AF37]/60 text-[9px] xs:text-[10px] sm:text-xs text-[#F3E5AB] font-semibold tracking-wider mb-1 sm:mb-1.5 lg:mb-3 shadow-[0_2px_12px_rgba(0,0,0,0.35)] font-calligraphy">
              <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
              <span>{brandName} • {t.hero.eventTitle}</span>
              <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
            </div>

            {/* Couple Names in Royal Calligraphy Style */}
            <div className="relative">
              <h1 className="font-calligraphy text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl leading-[1.1] text-[#FFFDF9] drop-shadow-[0_4px_16px_rgba(0,0,0,0.95)] font-bold tracking-normal">
                <span>{t.hero.bride}</span>
                <span className="text-[#F3E5AB] font-light text-lg xs:text-xl sm:text-3xl md:text-4xl mx-1.5 sm:mx-3 font-calligraphy">
                  {andText}
                </span>
                <span>{t.hero.groom}</span>
              </h1>

              {/* Calligraphic Flourish Swash Ribbon */}
              <div className="flex justify-center -mt-0.5 sm:-mt-1 opacity-85 animate-sway">
                <svg viewBox="0 0 300 35" className="w-24 xs:w-28 sm:w-44 h-3 sm:h-5 text-[#D4AF37]" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 18 C65 34 110 5 150 18 C190 31 235 2 280 18 C250 34 205 32 150 18 C95 4 48 5 20 18 Z" fill="currentColor" fillOpacity="0.85" />
                  <circle cx="150" cy="18" r="3.5" fill="#F3E5AB" stroke="#D4AF37" strokeWidth="1.5" />
                </svg>
              </div>
            </div>

          </div>

          {/* MIDDLE ZONE: 100% UNOBSTRUCTED FOR THE COUPLE'S FACES ON MOBILE/TABLET */}
          <div className="flex-1 w-full min-h-[40px] xs:min-h-[60px] sm:min-h-[140px] pointer-events-none lg:hidden" aria-hidden="true" />

          {/* BOTTOM ZONE: Auspicious Date, Time & Scroll Indicator */}
          <div className="hero-bottom-zone relative z-20 text-center text-[#FAF6F0] px-4 max-w-xl mx-auto w-full flex flex-col items-center shrink-0 lg:mt-5">
            
            {/* Date & Time Glassmorphic Badge */}
            <div className="inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 sm:gap-4 px-3.5 sm:px-6 py-1.5 sm:py-2 rounded-2xl sm:rounded-full bg-[#200509]/85 backdrop-blur-md border border-[#D4AF37]/50 text-[11px] sm:text-sm font-medium text-[#F3E5AB] shadow-[0_4px_25px_rgba(0,0,0,0.5)] mb-2 sm:mb-3 lg:mb-5 font-body-calligraphy max-w-full">
              <div className="flex items-center gap-1.5">
                <Calendar className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#D4AF37] shrink-0" />
                <span>{t.hero.dateDay} {t.hero.dateYear}</span>
              </div>
              <span className="w-1 h-1 bg-[#D4AF37] rounded-full hidden sm:inline-block"></span>
              <div className="flex items-center gap-1.5">
                <Clock className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#D4AF37] shrink-0" />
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
                <span className="text-[9px] sm:text-[11px] tracking-[0.25em] uppercase mb-0.5 sm:mb-1 text-[#F3E5AB] font-serif font-semibold group-hover:scale-105 transition-transform">
                  {scrollText}
                </span>
                <div className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border border-[#D4AF37]/60 flex items-center justify-center bg-[#4A0E17]/60 backdrop-blur-sm animate-bounce shadow-md">
                  <ChevronDown className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-[#D4AF37]" />
                </div>
              </a>
            </div>

          </div>
        </div>

        {/* RIGHT COLUMN ON DESKTOP: Unobstructed Royal Framed Portrait */}
        <div className="hidden lg:flex lg:col-span-6 justify-center items-center">
          <div className="relative w-full max-w-[520px]">
            <div className="absolute -inset-3 rounded-[36px] border border-[#D4AF37]/35 bg-[#D4AF37]/5 pointer-events-none" />
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[30px] border-[3px] border-[#D4AF37]/85 shadow-[0_24px_60px_rgba(0,0,0,0.65)] bg-[#2B070C]">
              <img
                src={t.hero.bgImageDesktop || "/Photo/Traditional/traditional-3.jpg"}
                alt={`${t.hero.bride} ${andText} ${t.hero.groom}`}
                className="w-full h-full object-cover object-[42%_35%] filter contrast-[103%]"
                loading="eager"
                fetchPriority="high"
                decoding="sync"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#180306]/45 via-transparent to-transparent pointer-events-none" />
              <div className="absolute inset-3 border border-[#D4AF37]/40 rounded-[22px] pointer-events-none" />
            </div>
          </div>
        </div>
      </div>

    </section>
  );
});

export default Hero;
