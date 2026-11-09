import React, { useState } from 'react';
import { GaneshaIcon, TutariIcon, PaithaniBorder } from './Icons';
import { MailOpen, Sparkles, ChevronDown } from 'lucide-react';
import { triggerAkshataShower } from '../utils/confetti';

export const RoyalEnvelope = ({ t, onOpen }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpen = () => {
    setIsOpen(true);
    triggerAkshataShower();
    if (onOpen) onOpen();
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      setTimeout(() => {
        heroEl.scrollIntoView({ behavior: 'smooth' });
      }, 400);
    }
  };

  if (isOpen) {
    return null; // Envelope opened, content revealed
  }

  return (
    <div className="relative z-30 py-10 px-4 flex flex-col items-center justify-center bg-gradient-to-b from-[#FAF7F2] via-[#F6ECE6] to-[#FAF7F2]">
      
      {/* Decorative Pastel Envelope Container */}
      <div className="relative w-full max-w-2xl bg-gradient-to-br from-[#FFFDF9] via-[#FAF2EE] to-[#F5E6DF] border-2 border-[#C5A059] rounded-2xl shadow-[0_15px_45px_rgba(160,110,95,0.15),inset_0_0_40px_rgba(255,255,255,0.9)] overflow-hidden transition-all duration-500 p-6 sm:p-10 text-center">
        
        {/* Paithani Motif Corner Accents */}
        <div className="absolute top-3 left-3 w-10 h-10 border-t-2 border-l-2 border-[#C5A059]" />
        <div className="absolute top-3 right-3 w-10 h-10 border-t-2 border-r-2 border-[#C5A059]" />
        <div className="absolute bottom-3 left-3 w-10 h-10 border-b-2 border-l-2 border-[#C5A059]" />
        <div className="absolute bottom-3 right-3 w-10 h-10 border-b-2 border-r-2 border-[#C5A059]" />

        {/* Sacred Invocation Header */}
        <div className="flex flex-col items-center mb-5">
          <GaneshaIcon className="w-16 h-16 sm:w-20 sm:h-20 text-[#A67C1E] filter drop-shadow-[0_2px_8px_rgba(197,160,89,0.35)] animate-pulse" />
          <h2 className="font-marathi-title text-xl sm:text-2xl text-[#7A4E0B] font-bold tracking-wider mt-3">
            {t.shlokaPrimary}
          </h2>
          <p className="text-xs sm:text-sm text-[#8B6520] tracking-wide mt-1 font-medium italic">
            {t.shlokaSecondary}
          </p>
        </div>

        <PaithaniBorder />

        {/* Middle Seal & Couple Teaser */}
        <div className="my-8 flex flex-col items-center">
          <div className="text-xs uppercase tracking-[0.25em] text-[#8B6520] font-bold mb-2">
            ॥ शुभविवाह निमंत्रण पत्रिका ॥
          </div>
          
          <h1 className="font-marathi-title text-3xl sm:text-5xl text-[#3D2329] font-extrabold tracking-wide mb-3">
            {t.groom.name} <span className="text-[#A67C1E] font-serif text-2xl sm:text-4xl">&</span> {t.bride.name}
          </h1>

          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-[#FFFDF9] border border-[#C5A059]/60 text-xs sm:text-sm text-[#7A4E0B] font-semibold shadow-sm">
            <span>📅 {t.weddingDate}</span>
            <span>•</span>
            <span>⏰ {t.muhuratTime}</span>
          </div>

          {/* Golden Rose Wax Seal Stamp Button */}
          <div className="mt-8">
            <button
              onClick={handleOpen}
              className="group relative inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#DFBE76] via-[#F2DEAA] to-[#C59B27] text-[#3D2329] font-bold text-sm sm:text-base tracking-wider uppercase shadow-[0_6px_25px_rgba(197,160,89,0.4)] hover:shadow-[0_8px_30px_rgba(197,160,89,0.6)] hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
            >
              <MailOpen className="w-5 h-5 text-[#3D2329] group-hover:rotate-12 transition-transform" />
              <span>{t.envelopeOpenBtn}</span>
              <Sparkles className="w-4 h-4 text-[#3D2329] animate-bounce" />
            </button>
            <div className="text-[11px] text-[#7A5C61] mt-2 font-medium">
              (पत्रिकेचे वाचन करण्यासाठी येथे स्पर्श करावा)
            </div>
          </div>
        </div>

        <div className="flex justify-center items-center gap-4 text-[#A67C1E]/80 text-xs mt-4">
          <TutariIcon className="w-8 h-8 opacity-70" />
          <span className="italic font-marathi-body text-[#7A5C61] font-semibold">{t.invitationGreeting}</span>
          <TutariIcon className="w-8 h-8 opacity-70 -scale-x-100" />
        </div>

      </div>

      {/* Gentle indicator to scroll */}
      <div className="flex flex-col items-center mt-6 text-[#8B6520] text-xs font-semibold">
        <span>खाली स्क्रोल करा किंवा पत्रिका उघडा</span>
        <ChevronDown className="w-4 h-4 animate-bounce mt-1" />
      </div>

    </div>
  );
};
