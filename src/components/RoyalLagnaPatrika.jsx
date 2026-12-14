import React from 'react';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';
import { ModernLogo } from './ModernLogo';
import { triggerMiniPetalShower } from '../utils/confetti';

export const RoyalLagnaPatrika = ({ t, lang = 'mr' }) => {
  return (
    <div className="relative w-full max-w-[540px] lg:max-w-[840px] mx-auto my-6 overflow-hidden rounded-[26px] sm:rounded-[32px] border-[3px] sm:border-[3.5px] border-[#4A0E17] bg-[#F2E7DA] shadow-[0_10px_35px_rgba(58,7,15,0.18)] ring-2 ring-[#D4AF37] ring-inset card-royal-lift">
      <div className="px-2.5 py-3.5 sm:px-8 sm:py-6">
        <div className="rounded-[18px] sm:rounded-[20px] border-[1.5px] border-[#D4AF37]/80 bg-[#F5EDE2] px-3 py-4 shadow-[inset_0_0_0_1px_rgba(212,175,55,0.15)] sm:px-6">
          <div className="text-center">
            <h2 className="font-calligraphy text-sm font-bold tracking-[0.18em] text-[#4A0E17] sm:text-lg">
              {t.common?.shreeGanesh || '॥ श्री गणेशाय नमः ॥'}
            </h2>
            <p className="font-calligraphy text-[10px] font-semibold tracking-[0.2em] text-[#8A6B3D] sm:text-xs">
              {t.common?.cordialInvitation || '॥ सस्नेह निमंत्रण ॥'}
            </p>
          </div>

          <div className="mt-3 flex justify-center">
            <ModernLogo size="sm" lang={lang} theme="light" />
          </div>

          <div className="mt-4 rounded-[18px] sm:rounded-[20px] border-[1.5px] border-[#D4AF37] bg-[#FFFDF9]/90 px-3 py-3.5 shadow-[0_3px_12px_rgba(74,14,23,0.05)] sm:px-5 sm:py-5 lg:px-8 lg:py-7 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:items-center lg:gap-6">
            <div className="text-center">
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#721B27] sm:text-xs">
                {t.couple.bride.salutation}
              </span>
              <h1 className="font-calligraphy text-3xl leading-none text-[#2B070C] sm:text-4xl">
                {t.couple.bride.name}
              </h1>
              <p className="mt-1 text-[11px] font-semibold text-[#362C28] sm:text-[13px]">
                {t.couple.bride.parents}
              </p>
              <p className="mt-0.5 text-[10px] text-[#7A6F66] sm:text-xs">
                {t.couple.bride.native}
              </p>
            </div>

            <div className="my-3 lg:my-0 flex items-center justify-center gap-2 lg:flex-col">
              <span className="h-px flex-1 max-w-[40px] sm:max-w-[64px] lg:max-w-none lg:flex-none lg:w-px lg:h-10 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent" />
              <span className="shrink-0 rounded-full bg-[#4A0E17] px-3 py-1 text-[9px] font-bold tracking-[0.1em] sm:tracking-[0.12em] text-[#F3E5AB] sm:text-[10px]">
                {t.common?.shubhmangalSavdhan || '॥ शुभमंगल सावधान ॥'}
              </span>
              <span className="h-px flex-1 max-w-[40px] sm:max-w-[64px] lg:max-w-none lg:flex-none lg:w-px lg:h-10 bg-gradient-to-r lg:bg-gradient-to-b from-transparent via-[#D4AF37] to-transparent" />
            </div>

            <div className="text-center">
              <span className="block text-[10px] font-bold uppercase tracking-[0.16em] text-[#721B27] sm:text-xs">
                {t.couple.groom.salutation}
              </span>
              <h1 className="font-calligraphy text-3xl leading-none text-[#2B070C] sm:text-4xl">
                {t.couple.groom.name}
              </h1>
              <p className="mt-1 text-[11px] font-semibold text-[#362C28] sm:text-[13px]">
                {t.couple.groom.parents}
              </p>
              <p className="mt-0.5 text-[10px] text-[#7A6F66] sm:text-xs">
                {t.couple.groom.native}
              </p>
            </div>
          </div>

          <div className="mt-4 text-center">
            <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#721B27] sm:text-xs">
              {t.story.inviteeConnector || (lang === 'mr' ? 'यांचा' : 'cordially invite your gracious presence to the')}
            </div>

            <h2 className="font-calligraphy text-[26px] leading-tight text-[#2B070C] sm:text-[34px]">
              ॥ {t.hero.eventTitle || 'शुभविवाह'} ॥
            </h2>

            <div className="mt-3 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 rounded-2xl sm:rounded-full bg-[#4A0E17] px-3.5 py-2 text-[10px] font-bold text-[#F3E5AB] shadow-[0_3px_8px_rgba(74,14,23,0.15)] sm:text-xs max-w-full">
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                <span>{t.hero.dateFull}</span>
              </span>
              <span className="text-[#D4AF37] hidden sm:inline">•</span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                <span>{t.hero.time}</span>
              </span>
            </div>

            <div className="mt-3 flex justify-center">
              <a
                href={t.venue.mapShareUrl || 'https://share.google/IAyx67KcyQf00X6VQ'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => triggerMiniPetalShower(e)}
                className="inline-flex items-center justify-center gap-2 rounded-2xl sm:rounded-full border border-[#D4AF37] bg-[#FAF6F0] px-3.5 py-2 text-[10px] font-semibold text-[#3E0A14] transition hover:bg-[#4A0E17] hover:text-[#F3E5AB] active:scale-95 sm:text-xs max-w-full text-center"
              >
                <MapPin className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                <span>{t.story?.locationBadge || t.venue.name}</span>
                <Navigation className="h-3 w-3 text-[#D4AF37] shrink-0" />
              </a>
            </div>

            <p className="mt-2 text-[10px] text-[#7A6F66] sm:text-[11px]">
              {t.venue.address}
            </p>

            <p className="mt-4 border-t border-dashed border-[#D4AF37]/70 pt-3 text-[10px] font-semibold text-[#721B27] sm:text-xs">
              {t.story.invitationBlessing || t.footer.families}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RoyalLagnaPatrika;
