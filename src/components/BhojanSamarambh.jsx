import React, { memo } from 'react';
import { Calendar, Clock, MapPin, CalendarPlus, ExternalLink, Sparkles, UtensilsCrossed } from 'lucide-react';
import { triggerMiniPetalShower } from '../utils/confetti';

/**
 * Unique Royal Pangat / Bhojan Samarambh (Wedding Feast) Section
 * Highlights the exact dining schedule from the Lagna Patrika (12:00 PM - 3:00 PM).
 */
export const BhojanSamarambh = memo(({ t, lang = 'mr' }) => {
  const bhojan = t.bhojan || {};
  const isMr = lang === 'mr';

  const badgeText = bhojan.badge || (isMr ? '॥ स्नेहभोजन निमंत्रण ॥' : '॥ Royal Wedding Feast ॥');
  const titleText = bhojan.title || (isMr ? 'भोजन समारंभ' : 'Bhojan Samarambh');
  const subtitleText = bhojan.subtitle || (isMr ? 'स्नेह, आपुलकी आणि पारंपरिक पंगतीचा गोडवा' : 'Traditional Maharashtrian Wedding Feast');
  const dateText = bhojan.date || (isMr ? 'रविवार, दि. २७ डिसेंबर २०२६' : 'Sunday, 27th December 2026');
  const timeText = bhojan.time || (isMr ? 'दुपारी १२ ते ३ वाजेपर्यंत' : '12:00 PM to 3:00 PM');
  const timeNote = bhojan.timeNote || (isMr ? 'शुभमुहूर्तापूर्वी स्नेहभोजनाचा आस्वाद' : 'Wedding Feast before the Shubh Muhurat');
  const venueText = bhojan.venue || (isMr ? 'रुक्मिणी पॅलेस मंगल कार्यालय, आगर खोरे (विवाहस्थळी)' : 'Rukmini Palace Mangal Karyalay, Agar Khore (Wedding Venue)');
  const quoteText = bhojan.quote || '';
  const timeline = bhojan.timeline || [];

  const calendarTitle = encodeURIComponent(
    isMr ? 'भोजन समारंभ - ऋचा आणि तुषार शुभविवाह' : 'Bhojan Samarambh (Wedding Feast) - Richa & Tushar'
  );
  const calendarDetails = encodeURIComponent(`${timeText} • ${quoteText}`);
  const calendarLocation = encodeURIComponent(venueText);
  // 12:00 PM - 3:00 PM IST => 06:30Z - 09:30Z
  const calendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${calendarTitle}&dates=20261227T063000Z/20261227T093000Z&details=${calendarDetails}&location=${calendarLocation}`;

  return (
    <section
      id="bhojan"
      className="relative overflow-hidden border-t border-[#D4AF37]/30 bg-[#FAF6F0] py-14 sm:py-20"
    >
      {/* Subtle Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl px-3.5 sm:px-6">
        {/* Section Header */}
        <div className="mb-8 text-center sm:mb-10 reveal-on-scroll">
          <div className="mb-2 inline-flex items-center gap-2">
            <span className="h-px w-6 bg-[#D4AF37]" />
            <span className="font-calligraphy text-[11px] font-semibold tracking-[0.2em] text-[#721B27] uppercase sm:text-xs">
              {badgeText}
            </span>
            <span className="h-px w-6 bg-[#D4AF37]" />
          </div>

          <h2 className="mb-2 font-calligraphy text-3xl text-[#2B070C] sm:text-5xl">
            {titleText}
          </h2>

          <p className="mx-auto max-w-lg text-xs font-medium text-[#7A6F66] sm:text-sm">
            {subtitleText}
          </p>
        </div>

        {/* Unique Royal Maroon Pangat Showcase Card */}
        <div className="mx-auto max-w-[660px] rounded-[30px] sm:rounded-[36px] border-[3px] border-[#D4AF37]/80 bg-gradient-to-br from-[#2B070C] via-[#410B14] to-[#220408] p-4 sm:p-8 text-[#FAF6F0] shadow-[0_18px_50px_rgba(43,7,12,0.32)] relative overflow-hidden card-royal-lift reveal-on-scroll">
          {/* Ornate Inner Hairline Golden Border */}
          <div className="pointer-events-none absolute inset-2.5 sm:inset-3.5 rounded-[22px] sm:rounded-[28px] border border-[#D4AF37]/40" />

          {/* Corner Filigree Motifs */}
          <span className="pointer-events-none absolute left-4 top-4 text-xs text-[#D4AF37]/75">❖</span>
          <span className="pointer-events-none absolute right-4 top-4 text-xs text-[#D4AF37]/75">❖</span>
          <span className="pointer-events-none absolute bottom-4 left-4 text-xs text-[#D4AF37]/75">❖</span>
          <span className="pointer-events-none absolute bottom-4 right-4 text-xs text-[#D4AF37]/75">❖</span>

          <div className="relative z-10 flex flex-col items-center text-center px-1 sm:px-4 py-2">
            {/* Bespoke Gold Maharashtrian Pangat Thali Crest SVG */}
            <div className="relative mb-4 flex items-center justify-center">
              <div className="absolute -inset-3 rounded-full bg-[#D4AF37]/20 blur-md pointer-events-none" />
              <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-full border-2 border-[#D4AF37] bg-[#220408] shadow-[0_6px_22px_rgba(0,0,0,0.45),inset_0_0_14px_rgba(212,175,55,0.25)]">
                <svg
                  viewBox="0 0 100 100"
                  className="h-14 w-14 sm:h-16 sm:w-16 text-[#F3E5AB]"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  {/* Outer Thali Rim */}
                  <circle cx="50" cy="52" r="36" stroke="#D4AF37" strokeWidth="2.2" />
                  <circle cx="50" cy="52" r="29" stroke="#D4AF37" strokeWidth="1" strokeDasharray="3 3" opacity="0.8" />
                  {/* Small Katori Bowls along upper arc */}
                  <circle cx="35" cy="36" r="6" stroke="#F3E5AB" strokeWidth="1.5" fill="#D4AF37" fillOpacity="0.15" />
                  <circle cx="50" cy="32" r="6" stroke="#F3E5AB" strokeWidth="1.5" fill="#D4AF37" fillOpacity="0.15" />
                  <circle cx="65" cy="36" r="6" stroke="#F3E5AB" strokeWidth="1.5" fill="#D4AF37" fillOpacity="0.15" />
                  {/* Central Sweet / Modak Motif */}
                  <path
                    d="M50 43 C44 49 41 55 41 60 C41 65 45 68 50 68 C55 68 59 65 59 60 C59 55 56 49 50 43 Z"
                    stroke="#F3E5AB"
                    strokeWidth="1.6"
                    fill="#D4AF37"
                    fillOpacity="0.28"
                  />
                  {/* Decorative Serving Flourish & Top Crown Diya */}
                  <path d="M36 74 Q50 79 64 74" stroke="#D4AF37" strokeWidth="1.5" strokeLinecap="round" />
                  <path d="M50 7 C47 11 47 15 50 17 C53 15 53 11 50 7 Z" fill="#F3E5AB" />
                </svg>
              </div>
            </div>

            {/* Highlighted Time Callout Banner */}
            <div className="mb-4 w-full max-w-md rounded-2xl border border-[#D4AF37]/65 bg-gradient-to-b from-[#55111C]/80 to-[#2F080F]/90 px-4 py-4 shadow-[inset_0_1px_0_rgba(243,229,171,0.2)]">
              <div className="mb-1.5 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#D4AF37]/15 px-3 py-0.5 text-[10px] sm:text-xs font-semibold text-[#F3E5AB] border border-[#D4AF37]/40">
                <UtensilsCrossed className="h-3 w-3 text-[#D4AF37] shrink-0" />
                <span>{timeNote}</span>
              </div>

              <div className="mt-1 flex items-center justify-center gap-2 font-calligraphy text-2xl sm:text-3xl font-bold text-[#F3E5AB] drop-shadow-sm">
                <Clock className="h-5 w-5 sm:h-6 sm:w-6 text-[#D4AF37] shrink-0" />
                <span>{timeText}</span>
              </div>

              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs sm:text-sm text-[#EADFC9]">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <Calendar className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                  <span>{dateText}</span>
                </span>
              </div>
            </div>

            {/* Venue Pill */}
            <div className="mb-5 inline-flex items-center justify-center gap-2 rounded-2xl sm:rounded-full border border-[#D4AF37]/45 bg-[#1B0307]/70 px-4 py-2 text-[11px] sm:text-xs font-medium text-[#F3E5AB] max-w-full">
              <MapPin className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
              <span>{venueText}</span>
            </div>

            {/* 3-Step Day Schedule Strip showing where Jevan fits */}
            {timeline.length > 0 && (
              <div className="mb-5 grid w-full grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3">
                {timeline.map((step, idx) => (
                  <div
                    key={idx}
                    className={`rounded-2xl border px-3 py-2.5 transition-all ${
                      step.active
                        ? 'border-[#D4AF37] bg-gradient-to-b from-[#D4AF37]/25 to-[#D4AF37]/10 shadow-[0_4px_18px_rgba(212,175,55,0.22)]'
                        : 'border-[#D4AF37]/25 bg-[#1C0408]/55 opacity-85'
                    }`}
                  >
                    <div className="flex items-center justify-center gap-1 text-[11px] sm:text-xs font-semibold text-[#F3E5AB]">
                      {step.active && <Sparkles className="h-3 w-3 text-[#D4AF37] shrink-0" />}
                      <span>{step.label}</span>
                    </div>
                    <div className={`mt-0.5 text-xs sm:text-sm font-bold ${step.active ? 'text-[#FFFDF9]' : 'text-[#EADFC9]/80'}`}>
                      {step.time}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Warm Hospitality Quote */}
            <p className="mx-auto max-w-lg text-xs sm:text-sm leading-relaxed text-[#EADFC9]/95 font-body-calligraphy">
              {quoteText}
            </p>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 border-t border-dashed border-[#D4AF37]/40 pt-5 w-full">
              <a
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => triggerMiniPetalShower(e)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37] bg-gradient-to-r from-[#D4AF37] to-[#B88924] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#2B070C] shadow-md transition hover:brightness-105 active:scale-95"
              >
                <CalendarPlus className="h-4 w-4 shrink-0" />
                <span>{bhojan.addToCalendar || (isMr ? 'कॅलेंडरमध्ये जोडा' : 'Add to Calendar')}</span>
              </a>

              <a
                href={t.venue?.mapShareUrl || 'https://share.google/IAyx67KcyQf00X6VQ'}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => triggerMiniPetalShower(e)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4AF37]/70 bg-[#2B070C]/80 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F3E5AB] transition hover:bg-[#4A0E17] active:scale-95"
              >
                <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
                <span>{bhojan.viewDirections || (isMr ? 'दिशा पहा (Maps)' : 'Directions (Maps)')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});

export default BhojanSamarambh;
