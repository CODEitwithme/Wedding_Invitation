import React, { useState, useEffect, useLayoutEffect, useRef, memo } from 'react';
import { Sparkles, MailOpen, ArrowRight } from 'lucide-react';
import { triggerAkshataShower } from '../utils/confetti';
import { ModernLogo } from './ModernLogo';

export const RoyalEnvelope = memo(({ t, lang = 'mr', onOpen }) => {
  const [isOpening, setIsOpening] = useState(false);
  const [isDismissed, setIsDismissed] = useState(false);

  // Laptop/desktop (lg+): scale the bi-fold card so it always fits the screen height,
  // keeping the same look on 1366x768, 1536x864, 1920x1080, etc.
  const cardRef = useRef(null);
  const [fit, setFit] = useState({ scale: 1, height: null });

  useLayoutEffect(() => {
    const el = cardRef.current;
    if (!el || isDismissed) return;
    const update = () => {
      let next = { scale: 1, height: null };
      if (window.innerWidth >= 1024) {
        const natural = el.offsetHeight; // unaffected by transform
        const available = window.innerHeight - 48; // aside padding (p-6)
        const scale = Math.max(0.6, Math.min(1, available / natural));
        if (scale < 1) next = { scale, height: natural * scale };
      }
      setFit((prev) =>
        Math.abs(prev.scale - next.scale) < 0.002 && prev.height === next.height ? prev : next
      );
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    window.addEventListener('resize', update);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', update);
    };
  }, [isDismissed]);

  useEffect(() => {
    if (isDismissed) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isDismissed]);

  const andText = t.common?.and || (lang === 'mr' ? 'आणि' : '&');
  const brandName = t.common?.brandName || (lang === 'mr' ? 'ऋतबंध' : 'Ritubandh');
  const invocation = t.hero?.invocation || t.common?.shreeGanesh || '॥ श्री गणेशाय नमः ॥';
  const openBtnText = lang === 'mr' ? 'पत्रिका उघडा' : 'Open Invitation';
  const tapHint = lang === 'mr' ? 'निमंत्रण पाहण्यासाठी स्पर्श करावा' : 'Tap the royal seal to open';
  const skipText = lang === 'mr' ? 'थेट पत्रिका पहा' : 'Skip to Invitation';
  const subhaVivahText = t.common?.weddingCeremony || t.hero?.eventTitle || 'शुभविवाह सोहळा';
  const ribbonText = t.story?.ribbon || (lang === 'mr' ? '॥ ऋणानुबंधाच्या गाठी ॥' : '॥ Sacred Union of Two Souls ॥');

  const handleOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    triggerAkshataShower();
    if (onOpen) onOpen();

    setTimeout(() => {
      setIsDismissed(true);
      const heroEl = document.getElementById('hero');
      if (heroEl) {
        heroEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 700);
  };

  if (isDismissed) {
    return null;
  }

  return (
    <aside 
      aria-label="Wedding Invitation Envelope"
      className={`fixed inset-0 z-50 flex justify-center items-start lg:items-center p-3 sm:p-6 bg-[#160205] transition-opacity duration-700 select-none overflow-y-auto overflow-x-hidden ${
        isOpening ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* 1. Grand Royal Palace Velvet Backdrop */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_50%_45%,#3D0710_0%,#240409_55%,#110103_100%)] pointer-events-none" />
      
      {/* 2. Celestial Sacred Mandala Sunburst Watermark Behind Envelope */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none opacity-20 overflow-hidden">
        <svg viewBox="0 0 800 800" className="w-[850px] h-[850px] text-[#D4AF37]" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="400" cy="400" r="380" stroke="currentColor" strokeWidth="1.5" strokeDasharray="6 6" />
          <circle cx="400" cy="400" r="340" stroke="currentColor" strokeWidth="1" />
          <circle cx="400" cy="400" r="280" stroke="currentColor" strokeWidth="1.5" strokeDasharray="8 8" />
          <circle cx="400" cy="400" r="220" stroke="currentColor" strokeWidth="1" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 400 400)`}>
              <line x1="400" y1="60" x2="400" y2="180" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
              <polygon points="400,45 406,65 394,65" fill="currentColor" fillOpacity="0.7" />
              <circle cx="400" cy="180" r="3" fill="currentColor" />
            </g>
          ))}
          {[15, 45, 75, 105, 135, 165, 195, 225, 255, 285, 315, 345].map((deg) => (
            <g key={deg} transform={`rotate(${deg} 400 400)`}>
              <path d="M400 240 Q425 300 400 360 Q375 300 400 240 Z" stroke="currentColor" strokeWidth="1.2" fill="currentColor" fillOpacity="0.08" />
            </g>
          ))}
        </svg>
      </div>

      {/* 3. Outer Palace Ornamental Border (Frames Desktop Display) */}
      <div className="hidden lg:flex absolute inset-5 border border-[#D4AF37]/25 rounded-[36px] pointer-events-none flex-col justify-between p-4 z-0">
        <div className="flex justify-between items-center text-[#D4AF37]/60 text-sm">
          <span>❖</span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#F3E5AB]/60 font-serif">॥ शुभमंगल सावधान ॥</span>
          <span>❖</span>
        </div>
        <div className="flex justify-between items-center text-[#D4AF37]/60 text-sm">
          <span>❖</span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-[#F3E5AB]/60 font-serif">॥ बनकर आणि हजारे परिवार ॥</span>
          <span>❖</span>
        </div>
      </div>

      {/* 4. Ambient Warm Spotlight Glow on Envelope */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-[#D4AF37]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* 5 & 6. Side flanking photos only on ultra-wide 2xl screens where extra space exists */}
      <div className="hidden 2xl:flex flex-col items-center absolute left-10 top-1/2 -translate-y-1/2 z-10 pointer-events-none -rotate-3 transition-transform duration-700 hover:rotate-0">
        <div className="p-2.5 rounded-2xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF5ED] to-[#F5ECE0] border-2 border-[#D4AF37] shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_25px_rgba(212,175,55,0.2)] max-w-[210px]">
          <div className="w-[184px] h-[250px] rounded-xl overflow-hidden border border-[#D4AF37]/60 bg-[#2B070C]">
            <img
              src="/Photo/Traditional/envelope-flank-left.jpg"
              alt="Richa & Tushar Traditional Moment"
              className="w-full h-full object-cover object-[50%_20%]"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="text-center pt-2 pb-0.5">
            <p className="font-calligraphy text-xs font-bold text-[#4A0E17]">
              {t.hero?.bride || 'ऋचा'} {andText} {t.hero?.groom || 'तुषार'}
            </p>
            <span className="text-[9px] tracking-[0.25em] uppercase text-[#8A6B3D] font-serif font-semibold">
              ॥ शुभविवाह ॥
            </span>
          </div>
        </div>
      </div>

      <div className="hidden 2xl:flex flex-col items-center absolute right-10 top-1/2 -translate-y-1/2 z-10 pointer-events-none rotate-3 transition-transform duration-700 hover:rotate-0">
        <div className="p-2.5 rounded-2xl bg-gradient-to-b from-[#FFFDF9] via-[#FAF5ED] to-[#F5ECE0] border-2 border-[#D4AF37] shadow-[0_20px_50px_rgba(0,0,0,0.65),0_0_25px_rgba(212,175,55,0.2)] max-w-[210px]">
          <div className="w-[184px] h-[250px] rounded-xl overflow-hidden border border-[#D4AF37]/60 bg-[#2B070C]">
            <img
              src="/Photo/Traditional/envelope-flank-right.jpg"
              alt="Richa & Tushar Traditional Grace"
              className="w-full h-full object-cover object-center"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="text-center pt-2 pb-0.5">
            <p className="font-calligraphy text-xs font-bold text-[#4A0E17]">
              {t.hero?.dateDay || '२७ डिसेंबर'} {t.hero?.dateYear || '२०२६'}
            </p>
            <span className="text-[9px] tracking-[0.25em] uppercase text-[#8A6B3D] font-serif font-semibold">
              ॥ ऋणानुबंध ॥
            </span>
          </div>
        </div>
      </div>

      {/* 7. MASTER ROYAL MAHARASHTRIAN ENVELOPE CARD (Vertical on <lg, Bi-Fold Horizontal Folder on lg+) */}
      <div
        className="relative z-20 w-full max-w-[480px] sm:max-w-[520px] lg:max-w-[880px] my-auto"
        style={fit.height ? { height: fit.height } : undefined}
      >
      <div
        ref={cardRef}
        style={fit.scale < 1 ? { transform: `scale(${fit.scale})`, transformOrigin: 'top center' } : undefined}
        className="relative w-full bg-gradient-to-b from-[#FFFDF9] via-[#FAF4EA] to-[#F5EADB] border-[3.5px] border-[#4A0E17] rounded-[32px] sm:rounded-[38px] shadow-[0_25px_70px_rgba(0,0,0,0.7),0_0_0_1.5px_rgba(212,175,55,0.7),inset_0_0_35px_rgba(212,175,55,0.12)] overflow-hidden transition-all duration-500 text-center ring-2 ring-[#D4AF37] ring-inset foil-shimmer">
        
        {/* TOP DECORATIVE SECTION: Royal Paithani Zari Header Band */}
        <div className="relative w-full py-2.5 sm:py-3 px-3 sm:px-4 bg-gradient-to-r from-[#2B070C] via-[#4A0E17] to-[#2B070C] border-b-2 border-[#D4AF37] flex items-center justify-between gap-2">
          <span className="text-[#D4AF37] text-xs shrink-0">❖</span>
          <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
            <span className="hidden xs:inline-block h-px w-4 sm:w-8 bg-gradient-to-r from-transparent to-[#D4AF37] shrink-0" />
            <span className="text-[9.5px] sm:text-xs tracking-[0.12em] sm:tracking-[0.25em] uppercase text-[#F3E5AB] font-serif font-bold truncate">
              ॥ {brandName} • {lang === 'mr' ? 'शुभविवाह निमंत्रण' : 'Wedding Invitation'} ॥
            </span>
            <span className="hidden xs:inline-block h-px w-4 sm:w-8 bg-gradient-to-l from-transparent to-[#D4AF37] shrink-0" />
          </div>
          <span className="text-[#D4AF37] text-xs shrink-0">❖</span>
        </div>

        {/* INVITATION CONTENT CONTAINER: Single column on <lg, 2-wing bi-fold grid on lg+ */}
        <div className="px-4 py-4 sm:px-7 sm:py-6 lg:px-8 lg:py-6 relative z-10 lg:grid lg:grid-cols-12 lg:grid-rows-[auto_auto_auto_auto_auto_auto] lg:gap-x-8 lg:items-center">
          
          {/* Ornate Inner Double Hairline Frame */}
          <div className="absolute inset-2.5 border border-[#D4AF37]/40 rounded-[24px] sm:rounded-[28px] pointer-events-none" />
          
          {/* Desktop Center Bi-Fold Spine Divider */}
          <div className="hidden lg:block absolute top-6 bottom-6 left-[42%] w-px bg-gradient-to-b from-transparent via-[#D4AF37]/45 to-transparent pointer-events-none" />

          {/* Corner Filigree Gems */}
          <span className="absolute top-3.5 left-3.5 text-[#D4AF37] text-xs">❖</span>
          <span className="absolute top-3.5 right-3.5 text-[#D4AF37] text-xs">❖</span>
          <span className="absolute bottom-3.5 left-3.5 text-[#D4AF37] text-xs">❖</span>
          <span className="absolute bottom-3.5 right-3.5 text-[#D4AF37] text-xs">❖</span>

          {/* 1. Auspicious Shree Ganesh Icon & Title */}
          <div className="relative z-10 flex flex-col items-center mb-2 lg:col-start-6 lg:col-span-7 lg:row-start-1 lg:mb-1.5">
            <div className="w-9 h-9 sm:w-10 sm:h-10 mb-1 p-1 rounded-full bg-[#FAF0E4] border border-[#D4AF37]/60 shadow-sm flex items-center justify-center">
              <img
                src="/assets/ganesh-symbol.png"
                alt="Shree Ganesh Symbol"
                className="w-6 h-6 sm:w-7 sm:h-7 object-contain filter drop-shadow-[0_1px_3px_rgba(74,14,23,0.3)]"
                loading="eager"
              />
            </div>

            <div className="flex items-center justify-center gap-2 mb-1">
              <span className="h-[1px] w-5 sm:w-10 bg-gradient-to-r from-transparent to-[#D4AF37]" />
              <h2 className="font-calligraphy text-xs sm:text-sm font-bold tracking-[0.22em] text-[#4A0E17] uppercase">
                {invocation}
              </h2>
              <span className="h-[1px] w-5 sm:w-10 bg-gradient-to-l from-transparent to-[#D4AF37]" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full bg-[#4A0E17] text-[#F3E5AB] text-[9.5px] sm:text-[10.5px] font-semibold tracking-wider shadow-sm font-calligraphy">
              <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
              <span>॥ {subhaVivahText} ॥</span>
              <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
            </div>
          </div>

          {/* 3. 3D ROYAL WAX SEAL MEDALLION */}
          <div className="relative z-20 mt-3 mb-2 lg:col-start-6 lg:col-span-7 lg:row-start-2 lg:mt-2 lg:mb-1.5 flex flex-col items-center">
            
            <button
              onClick={handleOpen}
              aria-label={openBtnText}
              className="group relative cursor-pointer focus:outline-none transition-transform duration-300 hover:scale-105 active:scale-95"
            >
              {/* Pulsing Golden Aura Halo */}
              <div className="absolute -inset-3.5 rounded-full bg-gradient-to-tr from-[#D4AF37]/45 via-[#FCF6BA]/50 to-[#AA771C]/30 blur-md opacity-90 group-hover:opacity-100 animate-pulse pointer-events-none" />
              
              {/* Outer Carved Golden Beaded Frame */}
              <div className="relative p-1 rounded-full bg-gradient-to-tr from-[#BF953F] via-[#FCF6BA] to-[#B38728] shadow-[0_8px_25px_rgba(74,14,23,0.45),0_0_0_1.5px_rgba(212,175,55,0.8)]">
                {/* 3D Wax Seal Rim in Deep Velvet Maroon */}
                <div className="rounded-full p-0.5 bg-[#2B070C] ring-2 ring-[#D4AF37] shadow-[inset_0_2px_8px_rgba(0,0,0,0.8)]">
                  <ModernLogo size="hero" lang={lang} theme="dark" />
                </div>
              </div>

              {/* Shimmering Wax Ribbon Pill */}
              <div className="absolute -bottom-2.5 left-1/2 -translate-x-1/2 whitespace-nowrap px-3 py-0.5 rounded-full bg-gradient-to-r from-[#4A0E17] via-[#721B27] to-[#4A0E17] text-[#F3E5AB] border border-[#D4AF37] text-[9px] sm:text-[10px] font-bold tracking-wider shadow-md flex items-center gap-1 group-hover:border-[#FCF6BA] transition-colors">
                <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
                <span>{openBtnText}</span>
                <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
              </div>
            </button>

            <p className="text-[9.5px] sm:text-[10.5px] text-[#8A6B3D] font-medium tracking-wide mt-3.5 italic">
              ({tapHint})
            </p>
          </div>

          {/* 4. Grand Couple Typography in Calligraphy */}
          <div className="relative z-10 my-2 lg:col-start-6 lg:col-span-7 lg:row-start-3 lg:my-1 text-center">
            <div className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.22em] text-[#721B27] font-semibold mb-0.5">
              {ribbonText}
            </div>

            <h1 className="font-calligraphy text-2xl xs:text-3xl sm:text-4xl text-[#2B070C] font-bold leading-tight drop-shadow-sm">
              <span>{t.hero?.bride || t.couple?.bride?.name}</span>
              <span className="text-[#8A6B3D] font-light text-xl xs:text-2xl sm:text-3xl mx-2 font-serif">
                {andText}
              </span>
              <span>{t.hero?.groom || t.couple?.groom?.name}</span>
            </h1>

            {/* Traditional Calligraphic Swash Flourish */}
            <div className="flex justify-center mt-1 opacity-85 animate-sway">
              <svg viewBox="0 0 200 24" className="w-28 sm:w-36 h-3 text-[#D4AF37]" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 12 C45 22 75 2 100 12 C125 22 155 2 190 12 C165 22 135 22 100 12 C65 2 35 2 10 12 Z" fill="currentColor" />
                <circle cx="100" cy="12" r="2.5" fill="#4A0E17" stroke="#D4AF37" strokeWidth="1" />
              </svg>
            </div>
          </div>

          {/* 2. ROYAL COUPLE PORTRAIT ARCHED PHOTO (Centered below names on mobile, Left Wing on lg+) */}
          <div className="relative z-10 mx-auto w-44 h-56 xs:w-48 xs:h-60 sm:w-56 sm:h-72 mt-4 mb-2.5 lg:col-start-1 lg:col-span-5 lg:row-start-1 lg:row-span-6 lg:w-full lg:max-w-[300px] lg:h-[400px] lg:my-0 rounded-[22px] overflow-hidden border-2 border-[#D4AF37] shadow-[0_8px_25px_rgba(74,14,23,0.3)] bg-[#2B070C]">
            <img
              src="/Photo/Traditional/envelope-portrait.jpg"
              alt={`${t.hero?.bride || 'ऋचा'} ${andText} ${t.hero?.groom || 'तुषार'}`}
              className="w-full h-full object-cover object-[50%_15%]"
              loading="eager"
              fetchPriority="high"
              decoding="sync"
            />
            {/* Soft Ambient Vignette */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#2B070C]/55 via-transparent to-transparent pointer-events-none" />
            
            {/* Inner Golden Hairline Ring */}
            <div className="absolute inset-1.5 border border-[#D4AF37]/50 rounded-[18px] pointer-events-none" />
          </div>

          {/* 5. Auspicious Muhurat Pill Ribbon */}
          <div className="relative z-10 my-2.5 lg:col-start-6 lg:col-span-7 lg:row-start-4 lg:justify-self-center lg:my-1.5 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 px-3.5 py-1.5 rounded-2xl sm:rounded-full bg-[#FAF0E4] border border-[#D4AF37]/80 text-[10px] sm:text-[11px] font-semibold text-[#4A0E17] shadow-sm max-w-full">
            <span>📅 {t.hero?.dateFull || 'रविवार, दि. २७/१२/२०२६'}</span>
            <span className="text-[#D4AF37] hidden sm:inline">•</span>
            <span>⏰ {t.hero?.time || 'दुपारी ३ वा. ३३ मि. (शुभमुहूर्त)'}</span>
          </div>

          {/* 6. Traditional Royal Ganapati Artwork Illustration */}
          <div className="relative w-full my-2 lg:col-start-6 lg:col-span-7 lg:row-start-5 lg:my-1 select-none pointer-events-none flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.16)_0%,transparent_68%)] pointer-events-none" />
            <img
              src="/assets/ganapati-royal.png"
              alt="Shree Ganesh Royal Illustration"
              className="relative w-52 sm:w-64 lg:w-44 mx-auto h-auto block drop-shadow-[0_2px_8px_rgba(74,14,23,0.12)]"
              loading="eager"
              decoding="async"
            />
          </div>

          {/* 7. Primary Regal CTA Button */}
          <div className="relative z-10 mt-2 sm:mt-3 lg:col-start-6 lg:col-span-7 lg:row-start-6 lg:mt-1.5 flex flex-col items-center gap-1.5">
            <button
              onClick={handleOpen}
              className="group relative w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3 rounded-full bg-gradient-to-r from-[#4A0E17] via-[#6B1422] to-[#4A0E17] text-[#FFFDF9] font-bold text-xs sm:text-sm tracking-wider uppercase shadow-[0_8px_25px_rgba(74,14,23,0.45)] hover:shadow-[0_10px_30px_rgba(74,14,23,0.6)] hover:scale-[1.03] active:scale-98 transition-all duration-300 border border-[#D4AF37] cursor-pointer"
            >
              <MailOpen className="w-4 h-4 text-[#F3E5AB] group-hover:rotate-12 transition-transform duration-300" />
              <span>{openBtnText}</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#D4AF37] group-hover:translate-x-1.5 transition-transform duration-300" />
            </button>

            {/* Quick Skip Link */}
            <button
              onClick={handleOpen}
              className="text-[10px] text-[#7A6F66] hover:text-[#4A0E17] tracking-wider transition-colors pt-0.5 cursor-pointer underline underline-offset-4"
            >
              {skipText}
            </button>
          </div>

        </div>

      </div>
      </div>
    </aside>
  );
});

export default RoyalEnvelope;
