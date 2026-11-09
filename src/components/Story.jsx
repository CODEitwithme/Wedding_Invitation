import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { RoyalLagnaPatrika } from './RoyalLagnaPatrika';

export const Story = ({ t }) => {
  const [activeMedia, setActiveMedia] = useState('couple'); // 'couple' | 'arch'
  const andText = t.common?.and || '&';

  return (
    <section id="story" className="py-12 sm:py-20 bg-[#FAF6F0] relative overflow-hidden">
      
      {/* Decorative Gold Corner Background Blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-[#4A0E17]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 relative z-10">
        
        {/* Top Story Section: Couple Photo / Royal Arch & Poetry */}
        <div id="story-media" className="flex flex-col md:flex-row items-center gap-8 md:gap-14 mb-14 sm:mb-20">
          
          {/* Media Container with Interactive Toggle */}
          <div className="w-full md:w-1/2">
            
            {/* Interactive Switcher Tabs: Couple Portrait vs Royal Arch */}
            <div className="flex items-center justify-center gap-2 mb-3">
              <button
                type="button"
                onClick={() => setActiveMedia('couple')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                  activeMedia === 'couple'
                    ? 'bg-[#4A0E17] text-[#F3E5AB] border border-[#D4AF37] shadow-sm'
                    : 'bg-[#FFFDF9] text-[#4A3C37] border border-[#D4AF37]/40 hover:border-[#D4AF37]'
                }`}
              >
                <Heart className="w-3 h-3 text-[#D4AF37]" />
                <span>{t.story.coupleTab || 'शुभ सोयरीक'}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveMedia('arch')}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer inline-flex items-center gap-1.5 ${
                  activeMedia === 'arch'
                    ? 'bg-[#4A0E17] text-[#F3E5AB] border border-[#D4AF37] shadow-sm'
                    : 'bg-[#FFFDF9] text-[#4A3C37] border border-[#D4AF37]/40 hover:border-[#D4AF37]'
                }`}
              >
                <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                <span>{t.story.royalFrameTab || 'राजेशाही कमान'}</span>
              </button>
            </div>

            <div className="relative max-w-sm mx-auto md:max-w-none">
              {/* Outer decorative gold offset frame */}
              <div className="absolute -top-2.5 -left-2.5 w-full h-full border border-[#D4AF37]/50 rounded-3xl bg-[#4A0E17]/5 pointer-events-none" />
              
              <div className="relative rounded-3xl overflow-hidden shadow-[0_12px_40px_rgba(74,14,23,0.18)] border-2 border-[#D4AF37]/60 bg-[#2B070C]">
                {activeMedia === 'couple' ? (
                  <img
                    src={t.story.image || "/Photo/Traditional/traditional-18.jpg"}
                    alt={`${t.hero.bride} ${andText} ${t.hero.groom}`}
                    className="w-full h-80 sm:h-96 md:h-[450px] object-cover object-[50%_18%] filter contrast-[103%] hover:scale-[1.02] transition-transform duration-700"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-80 sm:h-96 md:h-[450px] bg-[#1C0306] flex items-center justify-center p-2.5">
                    <img
                      src="/royal-frame.png"
                      alt={t.story.royalFrameTab || "राजेशाही लग्नपत्रिका कमान"}
                      className="w-full h-full object-contain filter contrast-[104%] hover:scale-[1.02] transition-transform duration-500"
                      loading="lazy"
                    />
                  </div>
                )}
                
                {/* Royal Bottom Name Banner */}
                <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-[#2B070C] via-[#2B070C]/70 to-transparent p-4 sm:p-5 text-center">
                  {activeMedia === 'couple' ? (
                    <>
                      <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-[#F3E5AB] drop-shadow">
                        {t.hero.bride} {andText} {t.hero.groom}
                      </span>
                      <p className="text-[10px] text-[#EADFC9] tracking-widest uppercase mt-0.5">
                        {t.story.ribbon}
                      </p>
                    </>
                  ) : (
                    <>
                      <span className="font-serif text-lg sm:text-xl font-bold tracking-wide text-[#F3E5AB] drop-shadow">
                        {t.story.royalFrameTab || 'राजेशाही लग्नपत्रिका कमान'}
                      </span>
                      <p className="text-[10px] text-[#EADFC9] tracking-widest uppercase mt-0.5">
                        {t.story.patrikaHeading}
                      </p>
                    </>
                  )}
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

        {/* AUTHENTIC ROYAL MAHARASHTRIAN LAGNA PATRIKA ARCH CARD */}
        <RoyalLagnaPatrika t={t} lang={t.lang || 'mr'} />

      </div>
    </section>
  );
};

export default Story;
