import React from 'react';
import { Heart, Sparkles, MapPin, Calendar, Clock } from 'lucide-react';
import { GaneshaIcon } from './Icons';

export const Story = ({ t }) => {
  const andText = t.common?.and || '&';

  return (
    <section id="story" className="py-12 sm:py-20 bg-[#FAF6F0] relative overflow-hidden">
      
      {/* Decorative Gold Corner Background Blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#4A0E17]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 relative z-10">
        
        {/* Top Story Section: Couple Photo & Poetry */}
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-14 mb-14 sm:mb-20">
          
          {/* Couple Photo with Royal Gold Frame */}
          <div className="w-full md:w-1/2">
            <div className="relative max-w-sm mx-auto md:max-w-none">
              {/* Outer decorative gold offset frame */}
              <div className="absolute -top-2.5 -left-2.5 w-full h-full border border-[#D4AF37]/50 rounded-3xl bg-[#4A0E17]/5 pointer-events-none" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(74,14,23,0.18)] border-2 border-[#D4AF37]/60 bg-[#2B070C]">
                <img
                  src={t.story.image || "/Photo/Traditional/traditional-2.jpg"}
                  alt={`${t.hero.bride} ${andText} ${t.hero.groom}`}
                  className="w-full h-80 sm:h-96 md:h-[450px] object-cover object-[50%_25%] filter contrast-[103%] hover:scale-[1.02] transition-transform duration-700"
                  loading="lazy"
                />
                
                {/* Royal Bottom Name Banner */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#2B070C] via-[#2B070C]/60 to-transparent p-4 sm:p-5 text-center">
                  <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-[#F3E5AB] drop-shadow">
                    {t.hero.bride} {andText} {t.hero.groom}
                  </span>
                  <p className="text-[10px] text-[#EADFC9] tracking-widest uppercase mt-0.5">
                    {t.story.ribbon}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Poetry & Story Description */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <div className="inline-flex items-center gap-2 mb-2.5">
              <span className="h-[1px] w-6 bg-[#D4AF37]" />
              <span className="text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#721B27] font-semibold font-calligraphy">
                {t.story.badge || t.story.title}
              </span>
              <span className="h-[1px] w-6 bg-[#D4AF37]" />
            </div>

            <h2 className="text-2xl sm:text-4xl md:text-5xl font-calligraphy text-[#2B070C] mb-4 sm:mb-6 font-bold leading-tight">
              {t.story.heading}
            </h2>

            <div className="space-y-4 sm:space-y-5 text-[#4A3C37] leading-relaxed text-sm sm:text-base">
              <p className="font-body-calligraphy text-base sm:text-lg md:text-xl text-[#721B27] font-semibold whitespace-pre-line leading-relaxed bg-[#F3E5AB]/25 p-4 rounded-2xl border-l-4 border-[#D4AF37] shadow-sm">
                "{t.story.quote}"
              </p>
              
              <p className="whitespace-pre-line leading-relaxed text-[#362C28] font-body-calligraphy text-xs sm:text-sm">
                {t.story.description}
              </p>
            </div>

            <div className="mt-6 flex justify-center md:justify-start items-center gap-2 text-[#721B27]">
              <Heart className="w-5 h-5 fill-[#721B27] text-[#721B27] animate-pulse" />
              <span className="text-xs font-calligraphy tracking-widest uppercase font-bold text-[#4A0E17]">
                {t.common?.shubhmangalSavdhan || '॥ शुभमंगल सावधान ॥'}
              </span>
            </div>
          </div>

        </div>

        {/* GRAND ROYAL MAHARASHTRIAN LAGNA PATRIKA CARD */}
        <div className="bg-[#FFFDF9] border-2 border-[#D4AF37]/65 rounded-[30px] sm:rounded-[40px] p-4.5 sm:p-10 md:p-12 shadow-[0_16px_50px_rgba(74,14,23,0.12),inset_0_0_60px_rgba(243,229,171,0.2)] relative overflow-hidden">
          
          {/* Decorative Corner Ornaments */}
          <div className="absolute top-2 left-2 text-[#D4AF37]/50 text-xs sm:text-sm pointer-events-none">❖</div>
          <div className="absolute top-2 right-2 text-[#D4AF37]/50 text-xs sm:text-sm pointer-events-none">❖</div>
          <div className="absolute bottom-2 left-2 text-[#D4AF37]/50 text-xs sm:text-sm pointer-events-none">❖</div>
          <div className="absolute bottom-2 right-2 text-[#D4AF37]/50 text-xs sm:text-sm pointer-events-none">❖</div>

          {/* Inner Hairline Arch Border */}
          <div className="absolute inset-2 sm:inset-4 border border-[#D4AF37]/30 rounded-[22px] sm:rounded-[32px] pointer-events-none" />

          {/* Shree Ganesha Invocation */}
          <div className="flex flex-col items-center justify-center mb-6 sm:mb-8 relative z-10 text-center">
            <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#FAF6F0] border border-[#D4AF37]/60 flex items-center justify-center shadow-sm mb-2 p-2">
              <GaneshaIcon className="w-full h-full text-[#721B27] filter drop-shadow-[0_2px_4px_rgba(212,175,55,0.4)]" />
            </div>
            
            <span className="font-calligraphy text-sm sm:text-base tracking-[0.25em] text-[#721B27] font-bold uppercase">
              {t.common?.shreeGanesh || '॥ श्री गणेशाय नमः ॥'}
            </span>
            <span className="text-xs text-[#8C6D37] font-semibold tracking-widest mt-0.5 font-calligraphy">
              {t.common?.cordialInvitation || '॥ सस्नेह निमंत्रण ॥'}
            </span>
          </div>

          {/* Official Wedding Logo & Interlocking Rings */}
          <div className="flex flex-col items-center justify-center my-3 sm:my-5 relative z-10">
            <div className="w-18 h-18 sm:w-22 sm:h-22 rounded-full border-2 border-[#D4AF37] p-1.5 bg-[#FFFDF9] shadow-[0_6px_25px_rgba(212,175,55,0.3)] mb-2.5 hover:scale-105 transition-transform duration-500">
              <img
                src={t.logo}
                alt={`${t.hero.bride} ${andText} ${t.hero.groom}`}
                className="w-full h-full object-contain rounded-full mix-blend-multiply"
              />
            </div>
            
            <div className="flex items-center justify-center gap-1.5">
              <div className="w-6 h-6 rounded-full border border-[#D4AF37] -mr-1.5 bg-white shadow-sm flex items-center justify-center">
                <Sparkles className="w-3 h-3 text-[#D4AF37]" />
              </div>
              <div className="w-6 h-6 rounded-full border border-[#D4AF37] bg-white shadow-sm flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D4AF37]" />
              </div>
            </div>
          </div>

          {/* Bride & Groom Family Details Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 text-center md:text-left relative z-10 mt-4 sm:mt-6">
            
            {/* Bride Details (चि. सौ. कां. ऋचा) */}
            <div className="bg-[#FAF6F0] rounded-2xl p-4 sm:p-6 border border-[#D4AF37]/40 shadow-sm hover:border-[#D4AF37] transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#D4AF37]/15 to-transparent rounded-bl-full pointer-events-none" />
              
              <span className="text-[11px] sm:text-xs font-bold text-[#721B27] tracking-wider uppercase block mb-1 font-body-calligraphy">
                {t.couple.bride.salutation}
              </span>
              
              <h3 className="font-calligraphy text-2xl sm:text-4xl font-bold text-[#2B070C] mb-2 sm:mb-2.5">
                {t.couple.bride.name}
              </h3>
              
              <p className="text-xs sm:text-sm font-semibold text-[#362C28] mb-1.5 leading-relaxed font-body-calligraphy">
                {t.couple.bride.parents}
              </p>
              
              <p className="text-[11px] sm:text-xs text-[#7A6F66] leading-relaxed font-body-calligraphy">
                {t.couple.bride.native}
              </p>
            </div>

            {/* Groom Details (चि. तुषार) */}
            <div className="bg-[#FAF6F0] rounded-2xl p-4 sm:p-6 border border-[#D4AF37]/40 shadow-sm hover:border-[#D4AF37] transition-all relative overflow-hidden">
              <div className="absolute top-0 right-0 w-16 h-16 bg-gradient-to-bl from-[#D4AF37]/15 to-transparent rounded-bl-full pointer-events-none" />
              
              <span className="text-[11px] sm:text-xs font-bold text-[#721B27] tracking-wider uppercase block mb-1 font-body-calligraphy">
                {t.couple.groom.salutation}
              </span>
              
              <h3 className="font-calligraphy text-2xl sm:text-4xl font-bold text-[#2B070C] mb-2 sm:mb-2.5">
                {t.couple.groom.name}
              </h3>
              
              <p className="text-xs sm:text-sm font-semibold text-[#362C28] mb-1.5 leading-relaxed font-body-calligraphy">
                {t.couple.groom.parents}
              </p>
              
              <p className="text-[11px] sm:text-xs text-[#7A6F66] leading-relaxed font-body-calligraphy">
                {t.couple.groom.native}
              </p>
            </div>

          </div>

          {/* Event Callout Banner */}
          <div className="mt-6 sm:mt-8 text-center pt-5 sm:pt-6 border-t border-[#D4AF37]/35 relative z-10">
            <span className="text-[11px] sm:text-xs tracking-[0.25em] font-semibold text-[#721B27] uppercase block mb-1 font-body-calligraphy">
              {t.story.inviteeConnector || 'यांचा'}
            </span>
            
            <div className="font-calligraphy text-2xl sm:text-4xl md:text-5xl font-bold text-[#2B070C] tracking-wide">
              ॥ {t.hero.eventTitle} ॥
            </div>
            
            <div className="flex flex-wrap items-center justify-center gap-2 mt-2 sm:mt-2.5 text-xs sm:text-sm text-[#4A0E17] font-semibold">
              <Calendar className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.hero.dateFull}</span>
              <span>•</span>
              <Clock className="w-4 h-4 text-[#D4AF37]" />
              <span>{t.hero.time}</span>
            </div>

            <div className="mt-3 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#FAF6F0] border border-[#D4AF37]/50 text-xs text-[#2B070C] shadow-sm">
              <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
              <span>{t.story.locationBadge || `${t.venue.name}, बेजवाट`}</span>
            </div>

            {/* Nimantrak Family Blessing */}
            <p className="mt-5 text-xs sm:text-sm text-[#721B27] font-semibold tracking-wide font-body-calligraphy">
              {t.story.invitationBlessing || t.footer.families}
            </p>
          </div>

        </div>

      </div>
    </section>
  );
};
