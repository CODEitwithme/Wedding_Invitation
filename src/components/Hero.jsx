import React from 'react';
import { ChevronDown, Calendar, Clock, Sparkles } from 'lucide-react';

export const Hero = ({ t, lang }) => {
  const andText = t.common?.and || (lang === 'mr' ? 'आणि' : '&');
  const invocationText = t.hero?.invocation || t.common?.shreeGanesh || '॥ श्री गणेशाय नमः ॥';
  const scrollText = t.hero?.scrollDown || (lang === 'mr' ? 'पत्रिका उघडा' : 'Explore Invitation');

  return (
    <section 
      id="hero" 
      className="relative min-h-[100dvh] h-[100dvh] flex items-end justify-center pb-8 sm:pb-14 overflow-hidden pt-16 sm:pt-20"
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
            className="w-full h-full object-cover object-[50%_25%] md:object-[50%_40%] filter contrast-[104%]"
            loading="eager"
            fetchPriority="high"
          />
        </picture>

        {/* Deep Royal Maroon & Wine Luxury Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#2B070C] via-[#2B070C]/55 to-[#2B070C]/35" />
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-[#2B070C]/30 to-[#2B070C]/70" />
      </div>

      {/* Decorative Royal Palace Jharokha Arch Framing */}
      <div className="absolute inset-2.5 sm:inset-6 border border-[#D4AF37]/35 rounded-[28px] sm:rounded-[44px] pointer-events-none z-10 flex flex-col justify-between p-3 sm:p-5">
        <div className="flex justify-between items-center text-[#F3E5AB]/75 text-xs font-serif">
          <span className="text-[#D4AF37]">❖</span>
          <span className="tracking-[0.25em] sm:tracking-[0.35em] uppercase text-[9px] sm:text-xs font-semibold">
            {invocationText}
          </span>
          <span className="text-[#D4AF37]">❖</span>
        </div>
        <div className="flex justify-between items-center text-[#D4AF37]/60 text-xs">
          <span>❖</span>
          <span>❖</span>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 text-center text-[#FAF6F0] px-4 max-w-3xl mx-auto w-full flex flex-col items-center">
        
        {/* Royal Monogram Medallion */}
        <div className="relative mb-3 sm:mb-4 group">
          {/* Ambient Rotating Gold Glow */}
          <div className="absolute -inset-1.5 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F3E5AB] to-[#C5A059] opacity-40 blur-md group-hover:opacity-75 transition-opacity" />
          
          <div className="relative w-18 h-18 sm:w-24 sm:h-24 rounded-full border-2 border-[#D4AF37] p-1.5 bg-[#FFFDF9] shadow-[0_8px_30px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-500 flex items-center justify-center">
            <img
              src={t.logo}
              alt={`${t.hero.bride} ${andText} ${t.hero.groom}`}
              className="w-full h-full object-contain rounded-full mix-blend-multiply"
            />
          </div>
        </div>

        {/* Subtitle / Tagline Badge */}
        <div className="flex items-center justify-center gap-2 mb-2 sm:mb-2.5">
          <div className="h-[1px] w-6 sm:w-14 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <p className="text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#F3E5AB] font-calligraphy font-semibold drop-shadow">
            {t.hero.tagline}
          </p>
          <div className="h-[1px] w-6 sm:w-14 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Event Seal Pill */}
        <div className="inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-1 rounded-full bg-[#4A0E17]/85 backdrop-blur-md border border-[#D4AF37]/60 text-[11px] sm:text-xs text-[#F3E5AB] font-semibold tracking-widest mb-3 shadow-[0_2px_15px_rgba(0,0,0,0.3)] font-calligraphy">
          <Sparkles className="w-3 h-3 text-[#D4AF37]" />
          <span>{t.hero.eventTitle}</span>
          <Sparkles className="w-3 h-3 text-[#D4AF37]" />
        </div>

        {/* Couple Names in Royal Calligraphy Style */}
        <div className="relative mb-3">
          <h1 className="font-calligraphy text-4xl xs:text-5xl sm:text-7xl md:text-8xl leading-[1.2] text-[#FFFDF9] drop-shadow-[0_4px_18px_rgba(0,0,0,0.85)] font-bold tracking-normal">
            <span>{t.hero.bride}</span>
            <span className="text-[#F3E5AB] font-light text-2xl xs:text-3xl sm:text-5xl md:text-6xl mx-2 sm:mx-4 font-calligraphy">
              {andText}
            </span>
            <span>{t.hero.groom}</span>
          </h1>

          {/* Calligraphic Flourish Swash Ribbon */}
          <div className="flex justify-center -mt-1 sm:-mt-2 opacity-85">
            <svg viewBox="0 0 300 40" className="w-40 sm:w-60 h-5 sm:h-8 text-[#D4AF37]" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M20 20 C65 38 110 5 150 20 C190 35 235 2 280 20 C250 38 205 36 150 20 C95 4 48 5 20 20 Z" fill="currentColor" fillOpacity="0.85" />
              <circle cx="150" cy="20" r="4" fill="#F3E5AB" stroke="#D4AF37" strokeWidth="1.5" />
            </svg>
          </div>
        </div>

        {/* Date & Time Glassmorphic Badge */}
        <div className="inline-flex flex-wrap items-center justify-center gap-2 sm:gap-4 px-4 sm:px-6 py-2 rounded-full bg-[#2B070C]/80 backdrop-blur-md border border-[#D4AF37]/50 text-xs sm:text-sm font-medium text-[#F3E5AB] shadow-[0_4px_20px_rgba(0,0,0,0.4)] mb-4 sm:mb-6 font-body-calligraphy">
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
        <div className="mt-1 sm:mt-2">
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
