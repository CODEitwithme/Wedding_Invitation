import React, { useState, memo } from 'react';
import { Map, Navigation, Car, HeartHandshake, Share2, Copy, Check, Phone, MessageCircle } from 'lucide-react';
import { triggerMiniPetalShower } from '../utils/confetti';

export const Venue = memo(({ t, lang }) => {
  const [copied, setCopied] = useState(false);

  const handleShareLocation = (e) => {
    triggerMiniPetalShower(e);
    const text = encodeURIComponent(
      t.share?.venueMessage ||
      `📍 ${t.venue.name} (${t.hero.bride} & ${t.hero.groom})\n${t.venue.address}\nGoogle Maps: ${t.venue.mapShareUrl}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const handleCopyAddress = (e) => {
    triggerMiniPetalShower(e);
    const fullText = `${t.venue.name}, ${t.venue.address} (${t.venue.landmark})`;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(fullText)
        .then(() => {
          setCopied(true);
          setTimeout(() => setCopied(false), 2500);
        })
        .catch(() => {
          // Graceful fallback if clipboard permission is denied
          const textarea = document.createElement('textarea');
          textarea.value = fullText;
          textarea.style.position = 'fixed';
          textarea.style.opacity = '0';
          document.body.appendChild(textarea);
          textarea.select();
          try {
            if (document.execCommand('copy')) {
              setCopied(true);
              setTimeout(() => setCopied(false), 2500);
            }
          } finally {
            document.body.removeChild(textarea);
          }
        });
    }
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
    <section id="venue" className="relative overflow-hidden border-t border-[#D4AF37]/30 bg-[#FAF6F0] py-10 sm:py-14">
      <div className="relative z-10 mx-auto max-w-4xl lg:max-w-6xl px-4 sm:px-6">
        <div className="mb-6 text-center sm:mb-9 reveal-on-scroll">
          <div className="mb-2 inline-flex items-center gap-2">
            <span className="h-px w-6 bg-[#D4AF37]" />
            <span className="font-calligraphy text-[11px] font-semibold tracking-[0.22em] text-[#721B27] uppercase sm:text-xs">
              {badgeText}
            </span>
            <span className="h-px w-6 bg-[#D4AF37]" />
          </div>

          <h2 className="mb-2 font-calligraphy text-3xl text-[#2B070C] sm:text-5xl">
            {t.venue.title}
          </h2>

          <p className="text-xs font-medium text-[#7A6F66] sm:text-sm">
            {t.venue.subtitle}
          </p>
        </div>

        <div className="lg:grid lg:grid-cols-12 lg:gap-8 lg:items-center">
        <div className="mx-auto max-w-[620px] lg:max-w-none lg:col-span-7 overflow-hidden rounded-[30px] border-[3.5px] border-[#4A0E17] bg-[#F2E7DA] shadow-[0_10px_35px_rgba(58,7,15,0.18)] ring-2 ring-[#D4AF37] ring-inset card-royal-lift reveal-on-scroll reveal-stagger-1">
          <div className="px-4 py-4 sm:px-6 sm:py-6">
            <div className="rounded-[22px] border-[1.5px] border-[#D4AF37]/80 bg-[#F5EDE2] p-3 shadow-[inset_0_0_0_1px_rgba(212,175,55,0.12)] sm:p-5">
              <div className="relative h-56 overflow-hidden rounded-[18px] border border-[#D4AF37]/50 bg-[#FAF6F0] sm:h-72">
                <iframe
                  title="Wedding Venue Location"
                  src={t.venue.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="absolute inset-0 h-full w-full contrast-[98%]"
                />
              </div>

              <div className="mt-4 text-center">
                <div className="mx-auto mb-3 h-px w-16 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent" />

                <div className="mb-2 inline-flex h-12 w-12 items-center justify-center rounded-full border-4 border-[#FFFDF9] bg-[#4A0E17] shadow-[0_4px_16px_rgba(74,14,23,0.25)] sm:h-14 sm:w-14">
                  <Map className="h-5 w-5 text-[#D4AF37] sm:h-6 sm:w-6" />
                </div>

                <h3 className="font-calligraphy text-2xl text-[#2B070C] sm:text-4xl">
                  {t.venue.name}
                </h3>

                <p className="mt-2 text-[11px] leading-relaxed text-[#4A3C37] sm:text-[14px]">
                  {t.venue.address}
                </p>

                <p className="mt-2 text-[11px] font-semibold text-[#721B27] sm:text-sm">
                  📍 {t.venue.landmark}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 border-t border-[#D4AF37]/30 pt-3 text-[10px] text-[#7A6F66] sm:text-xs">
                  <span className="flex items-center gap-1.5">
                    <Car className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                    {t.venue.parkingAmenity}
                  </span>
                  <span className="text-[#D4AF37] hidden sm:inline">•</span>
                  <span className="flex items-center gap-1.5">
                    <HeartHandshake className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                    {t.venue.familyAmenity}
                  </span>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <a
                    href={t.venue.mapShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => triggerMiniPetalShower(e)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37] bg-[#4A0E17] px-5 py-2.5 sm:py-3 text-[11px] font-bold text-[#F3E5AB] shadow-md transition hover:bg-[#5C131E] active:scale-95 sm:px-7 sm:text-sm"
                  >
                    <Navigation className="h-4 w-4 text-[#D4AF37] shrink-0" />
                    <span>{t.venue.buttonText}</span>
                  </a>

                  <button
                    onClick={(e) => handleCopyAddress(e)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/70 bg-[#FAF6F0] px-4 py-2.5 sm:py-3 text-[11px] font-bold text-[#2B070C] shadow-sm transition hover:bg-[#F3E5AB]/40 active:scale-95 sm:px-6 sm:text-sm"
                    title={copyBtnText}
                  >
                    {copied ? <Check className="h-4 w-4 text-green-600 shrink-0" /> : <Copy className="h-4 w-4 text-[#D4AF37] shrink-0" />}
                    <span>{copied ? copiedToast : copyBtnText}</span>
                  </button>

                  <button
                    onClick={(e) => handleShareLocation(e)}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/70 bg-[#FAF6F0] px-4 py-2.5 sm:py-3 text-[11px] font-bold text-[#2B070C] shadow-sm transition hover:bg-[#F3E5AB]/40 active:scale-95 sm:px-6 sm:text-sm"
                    title={shareBtnText}
                  >
                    <Share2 className="h-4 w-4 text-[#D4AF37] shrink-0" />
                    <span>{shareBtnText}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {contactList.length > 0 && (
          <div className="mx-auto mt-8 max-w-[620px] lg:mt-0 lg:max-w-none lg:col-span-5 rounded-[26px] border-[3px] border-[#4A0E17] bg-[#F2E7DA] p-4 shadow-[0_10px_30px_rgba(58,7,15,0.12)] ring-2 ring-[#D4AF37] ring-inset sm:p-6 reveal-on-scroll reveal-stagger-2">
            <div className="mb-5 text-center">
              <div className="mb-2 inline-flex items-center gap-2">
                <span className="h-px w-6 bg-[#D4AF37]" />
                <h4 className="font-calligraphy text-xl text-[#2B070C] sm:text-2xl">
                  {contactsTitle}
                </h4>
                <span className="h-px w-6 bg-[#D4AF37]" />
              </div>
              <p className="mt-1 text-[11px] text-[#7A6F66] sm:text-xs">
                {contactsSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
              {contactList.map((contact, idx) => (
                <div
                  key={idx}
                  className="rounded-[20px] border border-[#D4AF37]/70 bg-[#FFFDF9] p-4 shadow-[0_3px_12px_rgba(74,14,23,0.04)]"
                >
                  <div className="mb-3 text-center">
                    <span className="font-calligraphy text-sm font-bold text-[#2B070C] sm:text-lg">
                      {contact.name}
                    </span>
                    <div className="mt-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-[#721B27] sm:text-[11px]">
                      {contact.relation}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-center gap-2">
                    <a
                      href={`tel:${contact.phone}`}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37] bg-[#4A0E17] px-4 py-2 text-[10px] font-bold text-[#F3E5AB] shadow-sm transition hover:bg-[#5C131E] sm:text-xs"
                    >
                      <Phone className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                      <span>{callBtnText}</span>
                    </a>

                    <a
                      href={`https://wa.me/${contact.phone.replace(/[^0-9]/g, '')}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#25D366]/60 bg-[#25D366]/10 px-4 py-2 text-[10px] font-bold text-[#146c35] shadow-sm transition hover:bg-[#25D366] hover:text-white sm:text-xs"
                    >
                      <MessageCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{whatsappBtnText}</span>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        </div>
      </div>
    </section>
  );
});

