import React, { useState } from 'react';
import { Check, PhoneCall, MessageCircle, Heart } from 'lucide-react';
import { triggerAkshataShower } from '../utils/confetti';

export const RSVP = ({ t, lang = 'mr' }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    guests: '2',
    wish: '',
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name) return;
    setSubmitted(true);
    triggerAkshataShower();
  };

  const handleWhatsAppWish = () => {
    const text = encodeURIComponent(
      lang === 'mr'
        ? `💐 ॥ सस्नेह शुभाशिर्वाद ॥ 💐\n\nप्रिय ऋचा आणि तुषार,\n\n${formData.wish ? formData.wish : 'शुभविवाह सोहळ्याच्या हार्दिक शुभेच्छा! आपले भावी वैवाहिक जीवन सुख, समृद्धी आणि आनंदाने परिपूर्ण जावो हीच सदिच्छा!'}\n\n- सस्नेह: ${formData.name || 'आप्तेष्ट'}`
        : `💐 || Warmest Wedding Blessings || 💐\n\nDear Richa & Tushar,\n\n${formData.wish ? formData.wish : 'Wishing you a lifetime of love, joy, and togetherness on your wedding day!'}\n\n- From: ${formData.name || 'Well-wisher'}`
    );
    window.open(`https://wa.me/?text=${text}`, '_blank');
  };

  const thankYouTitle = lang === 'mr' ? '॥ आपले मनःपूर्वक आभार ॥' : '॥ Thank You Heartily ॥';
  const whatsappWishText = lang === 'mr' ? 'WhatsApp वर शुभेच्छा पाठवा' : 'Send Blessing via WhatsApp';
  const anotherRSVPText = lang === 'mr' ? 'दुसरी उपस्थिती नोंदवा' : 'Submit Another RSVP';
  const emergencyContactTitle = lang === 'mr' ? '॥ आपत्कालीन व संपर्क कक्ष ॥' : '॥ Assistance & Family Contact ॥';

  return (
    <section id="rsvp" className="py-14 sm:py-20 bg-[#FAF6F0] border-t border-[#D4AF37]/30 relative overflow-hidden">
      
      {/* Background Subtle Watermark */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-3xl mx-auto px-3.5 sm:px-6 relative z-10">
        
        {/* Title */}
        <div className="text-center mb-8 sm:mb-12">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
            <span className="text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#721B27] font-semibold font-calligraphy">
              {t.rsvp?.badge || (lang === 'mr' ? '॥ उपस्थिती व शुभाशिर्वाद ॥' : '॥ RSVP & Blessings ॥')}
            </span>
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-calligraphy text-[#2B070C] mb-2 font-bold">
            {t.rsvp.title}
          </h2>
          
          <p className="text-xs sm:text-sm text-[#7A6F66] font-medium max-w-md mx-auto font-body-calligraphy">
            {t.rsvp.subtitle}
          </p>

          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-3"></div>
        </div>

        {/* Royal RSVP Form Card */}
        <div className="bg-[#FFFDF9] p-5 sm:p-9 rounded-[28px] sm:rounded-[36px] border-2 border-[#D4AF37]/55 shadow-[0_12px_45px_rgba(74,14,23,0.1)] relative">
          {submitted ? (
            <div className="py-8 text-center flex flex-col items-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#4A0E17] text-[#F3E5AB] border-2 border-[#D4AF37] flex items-center justify-center mb-4 shadow-lg animate-bounce">
                <Check className="w-8 h-8 sm:w-10 sm:h-10 text-[#D4AF37]" />
              </div>
              
              <h3 className="font-calligraphy text-2xl sm:text-3xl font-bold text-[#2B070C] mb-2">
                {thankYouTitle}
              </h3>
              
              <p className="text-xs sm:text-sm text-[#4A3C37] max-w-sm mb-6 leading-relaxed font-body-calligraphy">
                {t.rsvp.successMsg}
              </p>

              <div className="flex flex-wrap items-center justify-center gap-3">
                <button
                  onClick={handleWhatsAppWish}
                  className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#25D366] text-white rounded-full text-xs sm:text-sm font-bold shadow-md hover:bg-[#1EBE5D] transition-all cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{whatsappWishText}</span>
                </button>

                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 bg-[#FAF6F0] border border-[#D4AF37] rounded-full text-xs font-semibold text-[#2B070C] hover:bg-[#F3E5AB]/40 transition-all cursor-pointer"
                >
                  {anotherRSVPText}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm font-body-calligraphy">
              
              {/* Full Name */}
              <div>
                <label className="block text-[#2B070C] font-semibold mb-1 text-xs">
                  {t.rsvp.nameLabel} <span className="text-[#721B27]">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder={lang === 'mr' ? 'उदा. श्री. व सौ. देशमुख' : 'e.g. Mr. & Mrs. Deshmukh'}
                  className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FAF6F0] border border-[#D4AF37]/50 text-[#2B070C] placeholder:text-[#A89A8E] focus:outline-none focus:border-[#721B27] focus:ring-1 focus:ring-[#721B27]"
                />
              </div>

              {/* Phone & Guests */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-[#2B070C] font-semibold mb-1 text-xs">
                    {t.rsvp.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+91 98XXXXXXXX"
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FAF6F0] border border-[#D4AF37]/50 text-[#2B070C] placeholder:text-[#A89A8E] focus:outline-none focus:border-[#721B27] focus:ring-1 focus:ring-[#721B27]"
                  />
                </div>

                <div>
                  <label className="block text-[#2B070C] font-semibold mb-1 text-xs">
                    {t.rsvp.guestLabel}
                  </label>
                  <select
                    value={formData.guests}
                    onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                    className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FAF6F0] border border-[#D4AF37]/50 text-[#2B070C] focus:outline-none focus:border-[#721B27] focus:ring-1 focus:ring-[#721B27]"
                  >
                    <option value="1">{lang === 'mr' ? '१ व्यक्ती' : '1 Guest'}</option>
                    <option value="2">{lang === 'mr' ? '२ व्यक्ती (दाम्पत्य)' : '2 Guests (Couple)'}</option>
                    <option value="3">{lang === 'mr' ? '३ व्यक्ती' : '3 Guests'}</option>
                    <option value="4+">{lang === 'mr' ? 'संपूर्ण परिवार (४+ सदस्य)' : 'Full Family (4+ Guests)'}</option>
                  </select>
                </div>
              </div>

              {/* Blessing Message */}
              <div>
                <label className="block text-[#2B070C] font-semibold mb-1 text-xs">
                  {t.rsvp.wishLabel}
                </label>
                <textarea
                  rows="3"
                  value={formData.wish}
                  onChange={(e) => setFormData({ ...formData, wish: e.target.value })}
                  placeholder={lang === 'mr' ? 'ऋचा आणि तुषार यांच्या भावी वाटचालीस आपले मंगल आशिर्वाद येथे लिहा...' : 'Write your warm blessings for Richa & Tushar here...'}
                  className="w-full px-4 py-2.5 sm:py-3 rounded-xl bg-[#FAF6F0] border border-[#D4AF37]/50 text-[#2B070C] placeholder:text-[#A89A8E] focus:outline-none focus:border-[#721B27] focus:ring-1 focus:ring-[#721B27]"
                />
              </div>

              {/* Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
                <button
                  type="submit"
                  className="w-full sm:w-auto flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-full bg-[#4A0E17] text-[#F3E5AB] font-bold text-xs sm:text-sm border border-[#D4AF37] hover:bg-[#5C131E] transition-all cursor-pointer shadow-md active:scale-98"
                >
                  <Heart className="w-4 h-4 text-[#D4AF37] fill-[#D4AF37]" />
                  <span>{t.rsvp.submitBtn}</span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppWish}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 py-3 px-5 rounded-full bg-[#25D366] text-white font-bold text-xs sm:text-sm shadow-md hover:bg-[#1EBE5D] transition-all cursor-pointer active:scale-98"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{whatsappWishText}</span>
                </button>
              </div>

            </form>
          )}

        </div>

        {/* Click to Call Family Contacts */}
        {t.contacts?.items && t.contacts.items.length > 0 && (
          <div className="mt-8 text-center">
            <p className="text-[11px] sm:text-xs uppercase tracking-widest text-[#721B27] font-bold mb-3 font-serif">
              {emergencyContactTitle}
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-xl mx-auto">
              {t.contacts.items.map((contact, idx) => (
                <a
                  key={idx}
                  href={`tel:${contact.phone}`}
                  className="flex items-center justify-between p-3.5 rounded-2xl bg-[#FFFDF9] border border-[#D4AF37]/50 shadow-sm hover:border-[#D4AF37] hover:bg-[#FAF6F0] transition-all text-left group"
                >
                  <div>
                    <span className="font-calligraphy text-sm font-bold text-[#2B070C] block group-hover:text-[#721B27]">
                      {contact.name}
                    </span>
                    <span className="text-[10px] sm:text-[11px] text-[#7A6F66]">
                      {contact.relation}
                    </span>
                  </div>

                  <div className="w-9 h-9 rounded-full bg-[#4A0E17] text-[#F3E5AB] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
                    <PhoneCall className="w-4 h-4 text-[#D4AF37]" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
