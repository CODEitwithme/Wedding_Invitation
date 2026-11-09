import React, { useState } from 'react';
import { Map, Navigation, Car, HeartHandshake, Share2, Copy, Check, Phone, MessageCircle } from 'lucide-react';

export const Venue = ({ t, lang }) => {
  const [copied, setCopied] = useState(false);

  const handleShareLocation = () => {
    const text = encodeURIComponent(
      t.share?.venueMessage || 
      `📍 ${t.venue.name} (${t.hero.bride} & ${t.hero.groom})\n${t.venue.address}\nGoogle Maps: ${t.venue.mapShareUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleCopyAddress = () => {
    const fullText = `${t.venue.name}, ${t.venue.address} (${t.venue.landmark})`;
    navigator.clipboard.writeText(fullText).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  const badgeText = t.venue?.badge || (lang === 'mr' ? '॥ कार्यस्थळ ॥' : '॥ Venue & Location ॥');
  const copyBtnText = t.venue?.copyAddressBtn || (lang === 'mr' ? 'पत्ता कॉपी करा' : 'Copy Address');
  const copiedToast = t.venue?.copiedToast || (lang === 'mr' ? 'पत्ता कॉपी केला! 📋' : 'Address copied! 📋');
  const shareBtnText = t.venue?.whatsappShareBtn || (lang === 'mr' ? 'WhatsApp वर लोकेशन पाठवा' : 'Share Location');

  const contactList = t.contacts?.items || [];
  const contactsTitle = t.contacts?.title || (lang === 'mr' ? 'कुटुंब संपर्क' : 'Family Contacts');
  const contactsSubtitle = t.contacts?.subtitle || (lang === 'mr' ? 'अधिक माहिती अथवा मार्गदर्शनासाठी संपर्क साधा' : 'For directions, assistance, or inquiries');
  const callBtnText = t.contacts?.callBtn || (lang === 'mr' ? 'कॉल करा' : 'Call');
  const whatsappBtnText = t.contacts?.whatsappBtn || 'WhatsApp';

  return (
    <section id="venue" className="py-14 sm:py-20 bg-[#FAF6F0] border-t border-[#D4AF37]/30 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-3.5 sm:px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-10 sm:mb-14">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
            <span className="text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#721B27] font-semibold font-serif">
              {badgeText}
            </span>
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-calligraphy text-[#2B070C] mb-2.5 font-bold">
            {t.venue.title}
          </h2>
          
          <p className="text-xs sm:text-sm text-[#7A6F66] font-medium font-body-calligraphy">
            {t.venue.subtitle}
          </p>
          
          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-3"></div>
        </div>

        {/* Venue Card with Embedded Map & Buttons */}
        <div className="bg-[#FFFDF9] rounded-[28px] sm:rounded-[36px] shadow-[0_12px_45px_rgba(74,14,23,0.1)] overflow-hidden border-2 border-[#D4AF37]/50 transition-all duration-300 flex flex-col p-3 sm:p-5">
          
          {/* Iframe Map */}
          <div className="relative h-60 sm:h-80 w-full rounded-[22px] sm:rounded-[28px] overflow-hidden bg-[#FAF6F0] border border-[#D4AF37]/30">
            <iframe
              title="Wedding Venue Location"
              src={t.venue.mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full contrast-[98%]"
            />
          </div>

          {/* Details & Actions */}
          <div className="p-4 sm:p-7 text-center flex-grow flex flex-col justify-between items-center">
            
            <div className="w-13 h-13 sm:w-16 sm:h-16 bg-[#4A0E17] text-[#F3E5AB] rounded-full flex items-center justify-center -mt-10 sm:-mt-14 mb-3 relative z-10 border-4 border-[#FFFDF9] shadow-[0_4px_16px_rgba(74,14,23,0.3)]">
              <Map className="w-6 h-6 sm:w-7 sm:h-7 text-[#D4AF37]" />
            </div>

            <h3 className="text-2xl sm:text-3xl md:text-4xl font-calligraphy font-bold text-[#2B070C] mb-1.5 leading-snug">
              {t.venue.name}
            </h3>

            <p className="text-[#4A3C37] text-xs sm:text-base max-w-lg mb-1.5 leading-relaxed font-medium font-body-calligraphy">
              {t.venue.address}
            </p>

            <p className="text-[#721B27] text-xs sm:text-sm font-semibold mb-4 font-body-calligraphy">
              📍 {t.venue.landmark}
            </p>

            {/* Quick amenities info */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 text-[11px] sm:text-xs text-[#7A6F66] mb-5 border-t border-[#D4AF37]/25 pt-3 w-full max-w-md">
              <span className="flex items-center gap-1.5">
                <Car className="w-3.5 h-3.5 text-[#D4AF37]" />
                {t.venue.parkingAmenity}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <HeartHandshake className="w-3.5 h-3.5 text-[#D4AF37]" />
                {t.venue.familyAmenity}
              </span>
            </div>

            {/* Buttons: Google Directions, Copy Address & WhatsApp Share Location */}
            <div className="flex flex-wrap items-center justify-center gap-2.5 w-full">
              <a
                href={t.venue.mapShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-7 py-3 bg-[#4A0E17] text-[#F3E5AB] rounded-full text-xs sm:text-sm font-bold border border-[#D4AF37] hover:bg-[#5C131E] transition-all shadow-md cursor-pointer hover:scale-105 active:scale-95"
              >
                <Navigation className="w-4 h-4 text-[#D4AF37]" />
                <span>{t.venue.buttonText}</span>
              </a>

              <button
                onClick={handleCopyAddress}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 bg-[#FAF6F0] text-[#2B070C] rounded-full text-xs sm:text-sm font-bold border border-[#D4AF37]/70 hover:bg-[#F3E5AB]/40 transition-all shadow-sm cursor-pointer active:scale-95"
                title={copyBtnText}
              >
                {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4 text-[#D4AF37]" />}
                <span>{copied ? copiedToast : copyBtnText}</span>
              </button>

              <button
                onClick={handleShareLocation}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 bg-[#FAF6F0] text-[#2B070C] rounded-full text-xs sm:text-sm font-bold border border-[#D4AF37]/70 hover:bg-[#F3E5AB]/40 transition-all shadow-sm cursor-pointer active:scale-95"
                title={shareBtnText}
              >
                <Share2 className="w-4 h-4 text-[#D4AF37]" />
                <span>{shareBtnText}</span>
              </button>
            </div>

          </div>

        </div>

        {/* Family Contact Cards Section */}
        {contactList.length > 0 && (
          <div className="mt-8 bg-[#FFFDF9] rounded-[24px] sm:rounded-[32px] p-5 sm:p-7 border border-[#D4AF37]/45 shadow-[0_8px_30px_rgba(74,14,23,0.06)]">
            <div className="text-center mb-5">
              <h4 className="text-lg sm:text-xl font-calligraphy font-bold text-[#2B070C]">
                {contactsTitle}
              </h4>
              <p className="text-xs text-[#7A6F66] mt-0.5 font-body-calligraphy">
                {contactsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {contactList.map((contact, idx) => (
                <div
                  key={idx}
                  className="bg-[#FAF6F0] rounded-2xl p-4 border border-[#D4AF37]/35 flex items-center justify-between gap-3"
                >
                  <div className="flex flex-col">
                    <span className="font-calligraphy font-bold text-sm sm:text-base text-[#2B070C]">
                      {contact.name}
                    </span>
                    <span className="text-xs text-[#721B27] font-semibold mt-0.5">
                      {contact.relation}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={`tel:${contact.phone}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-[#4A0E17] text-[#F3E5AB] text-xs font-bold border border-[#D4AF37]/60 hover:bg-[#5C131E] transition-all shadow-sm active:scale-95"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                      <span>{callBtnText}</span>
                    </a>
                    <a
                      href={`https://wa.me/${contact.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-[#25D366] text-white hover:bg-[#1EBE5D] transition-all shadow-sm active:scale-95"
                      title={whatsappBtnText}
                    >
                      <MessageCircle className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
