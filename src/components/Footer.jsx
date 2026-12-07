import React, { memo } from 'react';
import { ArrowUp, Sparkles, Heart, MessageCircle } from 'lucide-react';
import { triggerAkshataShower } from '../utils/confetti';
import { ModernLogo } from './ModernLogo';

export const Footer = memo(({ t, lang = 'mr' }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleShareWedding = () => {
    const url = window.location.href;
    const baseMessage = t.share?.weddingMessage || 
      (lang === 'mr'
        ? `💐 ॥ ऋतबंध • शुभविवाह सोहळा सस्नेह निमंत्रण ॥ 💐\n\nचि. सौ. कां. ऋचा आणि चि. तुषार यांचा शुभविवाह सोहळा रविवार, दि. २७ डिसेंबर २०२६ रोजी दुपारी ३ वा. ३३ मि. रुक्मिणी पॅलेस मंगल कार्यालय, मु. पो. आगर खोरे, ता. जुन्नर, जि. पुणे येथे संपन्न होत आहे.\n\nलग्नपत्रिका व अधिक माहितीसाठी आमची डिजिटल पत्रिका पहा:\n`
        : `💐 || Rutabandha • Wedding Ceremony Cordial Invitation || 💐\n\nRicha & Tushar cordially invite you to their Wedding Ceremony on Sunday, 27th December 2026 at 3:33 PM at Rukmini Palace Mangal Karyalay, At/Po. Agar Khore, Tal. Junnar, Dist. Pune.\n\nView our wedding invitation here:\n`);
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
    <footer className="relative bg-gradient-to-b from-[#1C0306] via-[#140204] to-[#0D0103] text-[#FAF6F0] pt-16 sm:pt-20 pb-28 md:pb-16 text-center">
      
      {/* Seamless Organic Top Wave / Arch Divider blending from #FAF6F0 */}
      <div className="absolute top-0 inset-x-0 -translate-y-[99%] overflow-hidden leading-none pointer-events-none">
        <svg 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none" 
          className="relative block w-full h-8 sm:h-14 text-[#1C0306] fill-current"
        >
          <path d="M0,0 C150,90 350,-40 600,45 C850,130 1050,-10 1200,30 L1200,120 L0,120 Z" />
        </svg>
      </div>

      {/* Decorative Gold Crest Hairline */}
      <div className="absolute top-0 inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-[#D4AF37]/60 to-transparent pointer-events-none" />

      {/* Ambient Deep Gold Glow (contained so it never causes horizontal overflow) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-36 bg-[#D4AF37]/10 rounded-full blur-[90px]" />
      </div>

      <div className="max-w-4xl mx-auto px-4 relative z-10 reveal-on-scroll">
        
        {/* Modern Wedding Monogram Crest */}
        <div className="flex justify-center mb-5">
          <ModernLogo size="md" lang={lang} theme="dark" />
        </div>

        {/* Sacred Ornament Ribbon */}
        <div className="flex items-center justify-center gap-3 mb-3 text-[#D4AF37]">
          <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-r from-transparent to-[#D4AF37]" />
          <span className="font-calligraphy text-xs sm:text-sm tracking-[0.25em] text-[#F3E5AB] uppercase">
            {t.common?.brandName || (lang === 'mr' ? 'ऋतबंध' : 'Rutabandha')} • {invitationBadge}
          </span>
          <span className="h-[1px] w-8 sm:w-16 bg-gradient-to-l from-transparent to-[#D4AF37]" />
        </div>

        {/* Couple Names */}
        <h2 className="font-calligraphy text-3xl sm:text-4xl md:text-5xl mb-2 text-[#FFFDF9] font-bold tracking-wide drop-shadow-sm">
          {t.footer.names}
        </h2>

        <p className="text-[#F3E5AB] mb-4 font-body-calligraphy tracking-[0.3em] text-xs sm:text-sm uppercase font-serif">
          {t.footer.date}
        </p>

        <div className="w-20 h-0.5 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent mx-auto mb-5" />

        <p className="text-xs sm:text-sm text-[#EADFC9] tracking-wide font-body-calligraphy max-w-lg mx-auto leading-relaxed mb-8 opacity-90">
          {t.footer.families}
        </p>

        {/* Action Buttons: WhatsApp Share & Petal Shower */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-10">
          <button
            onClick={handleShareWedding}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#25D366] text-white text-xs sm:text-sm font-bold hover:bg-[#1EBE5D] transition-all cursor-pointer shadow-lg active:scale-95"
            title="Share on WhatsApp"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{shareBtnText}</span>
          </button>

          <button
            onClick={triggerAkshataShower}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#3E0A14] border border-[#D4AF37]/75 text-xs sm:text-sm font-semibold text-[#F3E5AB] hover:bg-[#5C131E] hover:border-[#D4AF37] transition-all cursor-pointer shadow-md active:scale-95"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{flowerBtnText}</span>
          </button>
        </div>

        {/* Back to Top */}
        <div className="flex flex-col items-center justify-center gap-2 pt-6 border-t border-white/10 text-xs text-[#EADFC9]/75">
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 hover:text-[#FFFDF9] transition-colors p-1 cursor-pointer"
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
});

export default Footer;
