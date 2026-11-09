import React from 'react';
import { RoyalDivider, KalashIcon, DiyaIcon } from './Icons';
import { GraduationCap, Heart, MapPin, Users } from 'lucide-react';

export const Couple = ({ t, lang }) => {
  return (
    <section id="couple" className="py-16 sm:py-24 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        
        {/* Section Heading */}
        <div className="text-center mb-14">
          <div className="flex items-center justify-center gap-2 mb-2 text-[#A67C1E]">
            <DiyaIcon className="w-6 h-6" />
            <span className="text-xs tracking-[0.25em] uppercase font-bold text-[#8B6520]">
              {lang === 'mr' ? 'शुभमंगल सोहळा' : 'Sacred Union'}
            </span>
            <DiyaIcon className="w-6 h-6" />
          </div>

          <h2 className="font-marathi-title text-3xl sm:text-5xl font-bold gold-gradient-text tracking-wide">
            {t.coupleTitle}
          </h2>
          <p className="text-xs sm:text-sm text-[#7A5C61] mt-2 font-marathi-body max-w-xl mx-auto font-medium">
            {lang === 'mr'
              ? 'दोन सुसंस्कृत घराण्यांचा स्नेहबंध आणि दोन मनांचे पवित्र मिलन'
              : 'A beautiful union of two loving hearts and two respected families'}
          </p>

          <RoyalDivider />
        </div>

        {/* Bride & Groom Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 relative">
          
          {/* Centered Sacred Heart Knot icon in between on large screens */}
          <div className="hidden lg:flex absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-20 w-14 h-14 rounded-full bg-[#FFFDF9] border-2 border-[#C5A059] items-center justify-center shadow-[0_4px_20px_rgba(197,160,89,0.35)]">
            <Heart className="w-7 h-7 text-[#C97282] fill-[#C97282]/40 animate-pulse" />
          </div>

          {/* Groom Card (वर) */}
          <div className="card-luxury card-luxury-hover rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between shadow-[0_10px_35px_rgba(160,110,95,0.08)] bg-gradient-to-br from-[#FFFDF9]/95 via-[#FAF5F0]/90 to-[#F5ECE5]/80">
            {/* Top Ornamental Ribbon */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#EAF2EC]/60 to-transparent rounded-bl-full pointer-events-none" />
            <div className="absolute top-4 left-5 text-[11px] tracking-widest text-[#7A4E0B] font-bold uppercase px-3 py-1 rounded-full bg-[#FFFDF9] border border-[#C5A059]/50 shadow-sm">
              {t.groom.role}
            </div>

            <div>
              {/* Groom Image with Golden Pearl Frame */}
              <div className="flex flex-col items-center mt-4 mb-6">
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full p-2 bg-gradient-to-tr from-[#DFBE76] via-[#FFFDF9] to-[#C59B27] shadow-[0_8px_25px_rgba(160,110,95,0.18)]">
                  <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#FAF7F2]">
                    <img
                      src={t.groom.avatar}
                      alt={t.groom.name}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-[#FFFDF9] border border-[#C5A059] rounded-full p-2 shadow-md">
                    <KalashIcon className="w-5 h-5 text-[#A67C1E]" />
                  </div>
                </div>

                <div className="text-center mt-5">
                  <span className="text-xs text-[#8B6520] font-bold tracking-wider">
                    {t.groom.salutation}
                  </span>
                  <h3 className="font-marathi-title text-2xl sm:text-3xl font-bold text-[#3D2329] tracking-wide mt-0.5">
                    {t.groom.fullName}
                  </h3>
                </div>
              </div>

              {/* Groom Lineage & Details */}
              <div className="space-y-3.5 text-xs sm:text-sm border-t border-[#C5A059]/25 pt-5 text-[#3D2329] font-marathi-body">
                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#7A4E0B] font-bold">
                      {lang === 'mr' ? 'पालक: ' : 'Parents: '}
                    </span>
                    <span className="font-medium text-[#4A2E35]">{t.groom.parents}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#7A4E0B] font-bold">
                      {lang === 'mr' ? 'निवास / मूळ गाव: ' : 'Residence: '}
                    </span>
                    <span className="font-medium text-[#4A2E35]">{t.groom.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#7A4E0B] font-bold">
                      {lang === 'mr' ? 'शिक्षण व व्यवसाय: ' : 'Education & Career: '}
                    </span>
                    <span className="font-medium text-[#4A2E35]">{t.groom.education}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Groom Bio / Personality */}
            <div className="mt-6 p-4 rounded-2xl bg-[#FFFDF9]/90 border border-[#C5A059]/30 text-xs italic text-[#5C3B43] text-center font-medium shadow-sm">
              "{t.groom.bio}"
            </div>
          </div>

          {/* Bride Card (वधू) */}
          <div className="card-luxury card-luxury-hover rounded-3xl p-6 sm:p-8 relative overflow-hidden flex flex-col justify-between shadow-[0_10px_35px_rgba(160,110,95,0.08)] bg-gradient-to-br from-[#FFFDF9]/95 via-[#FAF5F0]/90 to-[#FCEEE9]/80">
            {/* Top Ornamental Ribbon */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#FCEEE9]/80 to-transparent rounded-bl-full pointer-events-none" />
            <div className="absolute top-4 left-5 text-[11px] tracking-widest text-[#7A4E0B] font-bold uppercase px-3 py-1 rounded-full bg-[#FFFDF9] border border-[#C5A059]/50 shadow-sm">
              {t.bride.role}
            </div>

            <div>
              {/* Bride Image with Golden Pearl Frame */}
              <div className="flex flex-col items-center mt-4 mb-6">
                <div className="relative w-40 h-40 sm:w-48 sm:h-48 rounded-full p-2 bg-gradient-to-tr from-[#DFBE76] via-[#FFFDF9] to-[#C59B27] shadow-[0_8px_25px_rgba(160,110,95,0.18)]">
                  <div className="w-full h-full rounded-full overflow-hidden border-2 border-[#FAF7F2]">
                    <img
                      src={t.bride.avatar}
                      alt={t.bride.name}
                      className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute -bottom-2 -right-2 bg-[#FFFDF9] border border-[#C5A059] rounded-full p-2 shadow-md">
                    <KalashIcon className="w-5 h-5 text-[#A67C1E]" />
                  </div>
                </div>

                <div className="text-center mt-5">
                  <span className="text-xs text-[#8B6520] font-bold tracking-wider">
                    {t.bride.salutation}
                  </span>
                  <h3 className="font-marathi-title text-2xl sm:text-3xl font-bold text-[#3D2329] tracking-wide mt-0.5">
                    {t.bride.fullName}
                  </h3>
                </div>
              </div>

              {/* Bride Lineage & Details */}
              <div className="space-y-3.5 text-xs sm:text-sm border-t border-[#C5A059]/25 pt-5 text-[#3D2329] font-marathi-body">
                <div className="flex items-start gap-3">
                  <Users className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#7A4E0B] font-bold">
                      {lang === 'mr' ? 'पालक: ' : 'Parents: '}
                    </span>
                    <span className="font-medium text-[#4A2E35]">{t.bride.parents}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#7A4E0B] font-bold">
                      {lang === 'mr' ? 'माहेर / सध्याचे वास्तव: ' : 'Residence: '}
                    </span>
                    <span className="font-medium text-[#4A2E35]">{t.bride.location}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="w-4 h-4 text-[#A67C1E] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-[#7A4E0B] font-bold">
                      {lang === 'mr' ? 'शिक्षण व व्यवसाय: ' : 'Education & Career: '}
                    </span>
                    <span className="font-medium text-[#4A2E35]">{t.bride.education}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bride Bio / Personality */}
            <div className="mt-6 p-4 rounded-2xl bg-[#FFFDF9]/90 border border-[#C5A059]/30 text-xs italic text-[#5C3B43] text-center font-medium shadow-sm">
              "{t.bride.bio}"
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
