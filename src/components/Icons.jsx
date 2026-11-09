import React from 'react';

// Royal Ganesha Motif
export const GaneshaIcon = ({ className = "w-16 h-16 text-[#A67C1E]" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M50 15 C42 15 36 21 36 28 C36 34 40 38 46 41 C43 45 38 49 32 50 C26 51 22 47 20 42 C18 37 19 31 23 27 C20 24 16 26 15 30 C13 38 18 48 27 52 C33 55 40 54 45 50 C44 58 40 68 45 76 C48 81 53 82 56 79 C60 75 58 68 56 62 C54 56 53 50 55 45 C60 49 68 49 74 45 C80 41 84 34 83 27 C82 22 77 18 72 21 C67 24 66 31 69 35 C70 37 72 37 73 35 C73 31 69 27 65 29 C61 31 60 36 62 40 C57 43 51 43 48 39 C54 36 57 32 57 27 C57 20 54 15 50 15 Z"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    {/* Tilak / Trishul mark */}
    <path d="M47 24 H53" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <path d="M48 20 H52" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    <circle cx="50" cy="27" r="1.6" fill="#C24141" />
    {/* Modak in trunk */}
    <circle cx="47" cy="74" r="2.8" fill="currentColor" />
  </svg>
);

// Sacred Kalash Motif
export const KalashIcon = ({ className = "w-10 h-10 text-[#A67C1E]" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Coconut */}
    <path d="M40 38 C40 25 50 15 50 15 C50 15 60 25 60 38 Z" fill="currentColor" opacity="0.85" />
    {/* Mango Leaves */}
    <path d="M50 36 C35 30 24 35 20 42 C30 43 42 40 50 36 Z" fill="currentColor" opacity="0.65" />
    <path d="M50 36 C65 30 76 35 80 42 C70 43 58 40 50 36 Z" fill="currentColor" opacity="0.65" />
    {/* Pot Rim */}
    <path d="M30 42 H70 V48 H30 Z" stroke="currentColor" strokeWidth="2" fill="currentColor" opacity="0.4" />
    {/* Pot Body */}
    <path
      d="M32 48 C25 58 24 72 34 82 C42 90 58 90 66 82 C76 72 75 58 68 48 Z"
      stroke="currentColor"
      strokeWidth="2.6"
    />
    {/* Sacred symbol */}
    <path d="M46 60 H54 M50 56 V64 M46 56 V58 M54 62 V64 M48 64 H46 M52 56 H54" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

// Traditional Maharashtrian Tutari (तुतारी)
export const TutariIcon = ({ className = "w-12 h-12 text-[#A67C1E]" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M18 78 C25 76 32 68 35 58 C38 46 45 32 58 26 C72 20 84 25 86 38 C88 50 78 64 62 70 C48 76 30 74 18 78 Z"
      stroke="currentColor"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    {/* Mouthpiece */}
    <circle cx="17" cy="78" r="3" fill="currentColor" />
    {/* Flare / Bell */}
    <path d="M82 28 C86 24 90 26 92 32 C93 38 90 44 85 46 Z" fill="currentColor" opacity="0.8" />
    {/* Decorative Ribbons */}
    <path d="M60 26 Q64 16 68 22" stroke="currentColor" strokeWidth="1.8" />
    <path d="M65 24 Q72 14 74 24" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

// Paithani Peacock Motif (पैठणी मोर)
export const PeacockIcon = ({ className = "w-10 h-10 text-[#A67C1E]" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path
      d="M35 65 C28 58 22 45 28 35 C32 28 40 26 44 32 C48 37 45 46 48 52 C52 46 58 40 68 38 C78 36 85 42 85 52 C85 66 68 78 50 82 C42 84 35 78 35 65 Z"
      stroke="currentColor"
      strokeWidth="2.2"
    />
    {/* Crown feather */}
    <circle cx="45" cy="22" r="2.5" fill="currentColor" />
    <path d="M43 28 L45 23" stroke="currentColor" strokeWidth="1.6" />
    {/* Eye */}
    <circle cx="38" cy="33" r="1.5" fill="currentColor" />
    {/* Plume feathers detail */}
    <circle cx="68" cy="52" r="3" stroke="currentColor" strokeWidth="1.6" />
    <circle cx="58" cy="64" r="3" stroke="currentColor" strokeWidth="1.6" />
  </svg>
);

// Diya / Deepam Motif
export const DiyaIcon = ({ className = "w-8 h-8 text-[#A67C1E]" }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    {/* Flame */}
    <path d="M50 18 C46 28 40 35 44 45 C47 51 53 51 56 45 C60 35 54 28 50 18 Z" fill="#E67E22" />
    <path d="M50 24 C48 30 45 35 47 41 C49 44 51 44 53 41 C55 35 52 30 50 24 Z" fill="#F1C40F" />
    {/* Lamp Bowl */}
    <path
      d="M20 54 C24 70 38 78 50 78 C62 78 76 70 80 54 C65 58 35 58 20 54 Z"
      stroke="currentColor"
      strokeWidth="2.6"
      fill="currentColor"
      fillOpacity="0.25"
    />
    {/* Base Stand */}
    <path d="M42 78 L38 88 H62 L58 78" stroke="currentColor" strokeWidth="2.2" fill="currentColor" fillOpacity="0.35" />
  </svg>
);

// Royal Ornamental Divider for Pastel Theme
export const RoyalDivider = ({ title }) => (
  <div className="flex items-center justify-center gap-3 my-6">
    <div className="h-[1px] w-16 md:w-28 bg-gradient-to-r from-transparent via-[#C5A059] to-[#C5A059]" />
    <span className="text-[#A67C1E] text-base font-serif">❖</span>
    {title && (
      <span className="font-marathi-title text-xs sm:text-sm tracking-widest text-[#7A4E0B] uppercase px-2 font-bold">
        {title}
      </span>
    )}
    <span className="text-[#A67C1E] text-base font-serif">❖</span>
    <div className="h-[1px] w-16 md:w-28 bg-gradient-to-l from-transparent via-[#C5A059] to-[#C5A059]" />
  </div>
);

// Paithani Border Line in Pastel Tones (Pastel Rose, Champagne Gold, Sage Green)
export const PaithaniBorder = () => (
  <div className="w-full flex items-center justify-center py-2 overflow-hidden opacity-95">
    <div className="w-full h-[6px] bg-gradient-to-r from-[#E8C4C4] via-[#D4AF37] to-[#E8C4C4] flex items-center justify-around">
      <div className="w-2.5 h-2.5 bg-[#4A6B56] rotate-45 border border-[#FFF]" />
      <div className="w-2.5 h-2.5 bg-[#D4AF37] rotate-45 border border-[#FFF]" />
      <div className="w-2.5 h-2.5 bg-[#B85D6C] rotate-45 border border-[#FFF]" />
      <div className="w-2.5 h-2.5 bg-[#D4AF37] rotate-45 border border-[#FFF]" />
      <div className="w-2.5 h-2.5 bg-[#4A6B56] rotate-45 border border-[#FFF]" />
    </div>
  </div>
);
