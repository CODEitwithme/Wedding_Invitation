import React from 'react';
import { ArrowUp, Sparkles, Heart, MessageCircle } from 'lucide-react';
import { triggerAkshataShower } from '../utils/confetti';

export const Footer = ({ t, lang = 'mr' }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareWedding = () => {
    const url = window.location.href;
    const baseMessage = t.share?.weddingMessage || 
      (lang === 'mr'
        ? `💐 ॥ शुभविवाह सोहळा सस्नेह निमंत्रण ॥ 💐\n\nचि. सौ. कां. ऋचा आणि चि. तुषार यांचा शुभविवाह सोहळा रविवार, दि. २७ डिसेंबर २०२६ रोजी सकाळी १०:३० वाजता रोकडे फार्म मंगल कार्यालय, बेजवाट येथे संपन्न होत आहे.\n\nलग्नपत्रिका व अधिक माहितीसाठी आमची डिजिटल पत्रिका पहा:\n`
        : `💐 || Wedding Ceremony Cordial Invitation || 💐\n\nRicha & Tushar cordially invite you to their Wedding Ceremony on Sunday, 27th December 2026 at 10:30 AM at Rokade Farm, Bejwat.\n\nView our wedding invitation here:\n`);
    const fullText = encodeURIComponent(`${baseMessage}${url}`);
    window.open(`https://wa.me/?text=${fullText}`, '_blank');
  };

  const invitationBadge = t.common?.cordialInvitation || (lang === 'mr' ? '॥ सस्नेह निमंत्रण ॥' : '॥ CORDIAL INVITATION ॥');
  const shareBtnText = t.footer?.shareWhatsAppBtn || (lang === 'mr' ? 'WhatsApp वर निमंत्रण शेअर करा' : 'Share on WhatsApp');
  const flowerBtnText = t.footer?.flowerBtn || t.common?.flowerBtn || (lang === 'mr' ? 'अक्षता व आशीर्वाद 🌸' : 'Shower Petals 🌸');
  const backToTopText = t.footer?.backToTop || (lang === 'mr' ? 'सुरुवातीस जा (Back to Top)' : 'Back to Top');
  const madeWithText = t.common?.madeWith || 'Made with';
  const forCoupleText = t.common?.forCouple || (lang === 'mr' ? 'ऋचा आणि तुषार यांच्यासाठी • २०२६' : 'for Richa & Tushar • 2026');

  return (
    <footer className="bg-[#2B070C] text-[#FAF6F0] pt-14 pb-28 md:pb-16 text-center border-t-2 border-[#D4AF37]/45 relative overflow-hidden">
      
      {/* Background Subtle Gold Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-32 bg-[#D4AF37]/15 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 relative z-10">
        
        {/* Official Wedding Logo Seal */}
        <div className="flex justify-center mb-4">
          <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#D4AF37] p-1 bg-[#FFFDF9] shadow-[0_6px_30px_rgba(212,175,55,0.4)] hover:scale-105 transition-transform duration-500">
            <img
              src={t.logo}
              alt={t.footer.names}
              className="w-full h-full object-contain rounded-full mix-blend-multiply"
            />
          </div>
        </div>

        {/* Sacred Ornament */}
        <div className="flex items-center justify-center gap-3 mb-3 text-[#D4AF37]">
          <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="font-calligraphy text-xs sm:text-sm tracking-[0.25em] text-[#F3E5AB] uppercase">
            {invitationBadge}
          </span>
          <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Couple Names */}
        <h2 className="font-calligraphy text-3xl sm:text-4xl md:text-5xl mb-2 text-[#FFFDF9] font-bold tracking-wide">
          {t.footer.names}
        </h2>

        <p className="text-[#F3E5AB] mb-4 font-body-calligraphy tracking-[0.3em] text-xs sm:text-sm uppercase font-serif">
          {t.footer.date}
        </p>

        <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-5" />

        <p className="text-xs sm:text-sm text-[#EADFC9] tracking-wide font-body-calligraphy max-w-lg mx-auto leading-relaxed mb-6">
          {t.footer.families}
        </p>

        {/* Action Buttons: WhatsApp Share & Petal Shower */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-8">
          <button
            onClick={handleShareWedding}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs sm:text-sm font-bold hover:bg-[#1EBE5D] transition-all cursor-pointer shadow-md active:scale-95"
            title="Share on WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{shareBtnText}</span>
          </button>

          <button
            onClick={triggerAkshataShower}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#4A0E17] border border-[#D4AF37] text-xs sm:text-sm font-semibold text-[#F3E5AB] hover:bg-[#5C131E] transition-all cursor-pointer shadow-sm active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{flowerBtnText}</span>
          </button>
        </div>

        {/* Back to Top */}
        <div className="flex flex-col items-center justify-center gap-2 pt-6 border-t border-white/10 text-xs text-[#EADFC9]/70">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-[#FFFDF9] transition-colors p-1"
          >
            <ArrowUp className="w-4 h-4 text-[#D4AF37]" />
            <span>{backToTopText}</span>
          </button>

          <div className="flex items-center gap-1 text-[11px] text-[#EADFC9]/50 mt-1">
            <span>{madeWithText}</span>
            <Heart className="w-3 h-3 text-[#D4AF37] fill-[#D4AF37]" />
            <span>{forCoupleText}</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
