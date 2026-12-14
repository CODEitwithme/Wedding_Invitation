import React, { memo } from 'react';
import { Calendar, Clock, MapPin, Sparkles, CalendarPlus, ExternalLink } from 'lucide-react';
import { triggerMiniPetalShower } from '../utils/confetti';

export const Events = memo(({ t, lang }) => {
  const eventList = t.events?.items || t.events || [];

  const createGoogleCalendarLink = (event) => {
    const isDay27 = event.date.includes('27') || event.date.includes('२७');
    const dateStr = isDay27 ? '20261227' : '20261226';
    let startTime = '100300Z'; // 03:33 PM IST
    let endTime = '130000Z';   // 06:30 PM IST
    if (event.id === 'haldi') {
      startTime = '043000Z';   // 10:00 AM IST
      endTime = '063000Z';     // 12:00 PM IST
    }

    const title = encodeURIComponent(`${event.title} - Richa & Tushar Wedding`);
    const details = encodeURIComponent(event.desc);
    const location = encodeURIComponent(event.venue);
    const dates = `${dateStr}T${startTime}/${dateStr}T${endTime}`;

    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&dates=${dates}&details=${details}&location=${location}`;
  };

  const badgeText = t.events?.badge || (lang === 'mr' ? '॥ कार्यक्रम पत्रिका ॥' : '॥ Ceremony Schedule ॥');
  const titleText = t.events?.title || t.eventsTitle || 'Ceremonies';
  const subtitleText = t.events?.subtitle || (lang === 'mr'
    ? 'आनंद, उत्साह आणि पारंपरिक रीतीरिवाजांचा मंगल सोहळा'
    : 'A celebratory schedule of joyous customs and timeless traditions');
  const prefixText = t.events?.eventNumberPrefix || (lang === 'mr' ? 'क्रमांक' : 'Event');
  const addToCalText = t.events?.addToCalendar || (lang === 'mr' ? 'कॅलेंडरमध्ये जोडा' : 'Add to Calendar');
  const viewDirText = t.events?.viewDirections || (lang === 'mr' ? 'दिशा पहा (Maps)' : 'Directions (Maps)');

  return (
    <section id="details" className="relative overflow-hidden border-t border-[#D4AF37]/30 bg-[#FAF6F0] py-10 sm:py-14">
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/5 blur-3xl" />

      <div className="relative z-10 mx-auto max-w-4xl lg:max-w-5xl px-4 sm:px-6">
        <div className="mb-6 text-center sm:mb-9 reveal-on-scroll">
          <div className="mb-2 inline-flex items-center gap-2">
            <span className="h-px w-6 bg-[#D4AF37]" />
            <span className="font-calligraphy text-[11px] font-semibold tracking-[0.22em] text-[#721B27] uppercase sm:text-xs">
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

        <div className="space-y-6 sm:space-y-8 lg:space-y-0 lg:grid lg:grid-cols-2 lg:gap-8 lg:items-stretch">
          {eventList.map((event, index) => (
            <div
              key={event.id || index}
              className={`mx-auto w-full max-w-[540px] lg:max-w-none flex flex-col overflow-hidden rounded-[30px] border-[3.5px] border-[#4A0E17] bg-[#F2E7DA] shadow-[0_12px_30px_rgba(58,7,15,0.18)] ring-2 ring-[#D4AF37] ring-inset card-royal-lift reveal-on-scroll reveal-stagger-${(index % 3) + 1}`}
            >
              <div className="relative h-[340px] xs:h-[400px] sm:h-[480px] lg:h-[380px] overflow-hidden shrink-0">
                <img
                  src={event.image}
                  alt={event.title}
                  className="absolute inset-0 h-full w-full object-cover object-[50%_22%]"
                  loading="lazy"
                  decoding="async"
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to bottom, transparent 48%, rgba(245, 237, 226, 0.08) 58%, rgba(245, 237, 226, 0.55) 78%, #F5EDE2 100%)',
                  }}
                />
                <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37]/70 bg-[#2B070C]/80 px-3 py-1 text-[10px] font-semibold text-[#F3E5AB] backdrop-blur-sm sm:text-xs">
                  <Sparkles className="h-3 w-3 text-[#D4AF37]" />
                  <span>{prefixText} {index + 1}</span>
                </div>
              </div>

              <div className="bg-[#F5EDE2] px-4 pb-4 pt-2 text-center sm:px-6 sm:pb-5 sm:pt-2 flex-1 flex flex-col">
                <h3 className="font-calligraphy text-[24px] leading-tight text-[#2B070C] sm:text-[30px]">
                  {event.title}
                </h3>

                <div className="mt-4 space-y-2 text-[11px] text-[#4A3C37] sm:text-[13px]">
                  <div className="flex items-center justify-center gap-2 font-semibold text-[#721B27]">
                    <Calendar className="h-4 w-4 text-[#D4AF37] shrink-0" />
                    <span>{event.date}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 font-semibold text-[#721B27]">
                    <Clock className="h-4 w-4 text-[#D4AF37] shrink-0" />
                    <span>{event.time}</span>
                  </div>
                  <div className="flex items-center justify-center gap-2 text-[#5C504A]">
                    <MapPin className="h-4 w-4 text-[#D4AF37] shrink-0" />
                    <span>{event.venue}</span>
                  </div>
                </div>

                <p className="mt-4 text-[11px] leading-relaxed text-[#7A6F66] sm:text-[12.5px]">
                  {event.desc}
                </p>

                <div className="mt-5 lg:mt-auto flex flex-wrap items-center justify-center gap-2 border-t border-dashed border-[#D4AF37]/70 pt-4">
                  <a
                    href={createGoogleCalendarLink(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => triggerMiniPetalShower(e)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37] bg-[#FAF6F0] px-3 py-2 text-[10px] font-semibold text-[#2B070C] transition hover:bg-[#4A0E17] hover:text-[#F3E5AB] active:scale-95 sm:text-xs"
                  >
                    <CalendarPlus className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{addToCalText}</span>
                  </a>

                  <a
                    href={t.venue.mapShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => triggerMiniPetalShower(e)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D4AF37] bg-[#FAF6F0] px-3 py-2 text-[10px] font-semibold text-[#2B070C] transition hover:bg-[#4A0E17] hover:text-[#F3E5AB] active:scale-95 sm:text-xs"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#D4AF37]" />
                    <span>{viewDirText}</span>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
