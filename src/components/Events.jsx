import React from 'react';
import { Calendar, Clock, MapPin, Sparkles, CalendarPlus, ExternalLink } from 'lucide-react';

export const Events = ({ t, lang }) => {
  const eventList = t.events?.items || t.events || [];

  const createGoogleCalendarLink = (event) => {
    const isDay27 = event.date.includes('27') || event.date.includes('२७');
    const dateStr = isDay27 ? '20261227' : '20261226';
    let startTime = '050000Z'; // 10:30 AM IST
    let endTime = '090000Z';   // 02:30 PM IST
    if (event.id === 'haldi') { 
      startTime = '113000Z';   // 05:00 PM IST
      endTime = '153000Z';     // 09:00 PM IST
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
  const mainEventText = t.events?.mainEvent || (lang === 'mr' ? 'मुख्य सोहळा' : 'Main Ceremony');
  const prefixText = t.events?.eventNumberPrefix || (lang === 'mr' ? 'क्रमांक' : 'Event');
  const addToCalText = t.events?.addToCalendar || (lang === 'mr' ? 'कॅलेंडरमध्ये जोडा' : 'Add to Calendar');
  const viewDirText = t.events?.viewDirections || (lang === 'mr' ? 'दिशा पहा (Maps)' : 'Directions (Maps)');

  return (
    <section id="details" className="py-14 sm:py-20 bg-[#FAF6F0] border-t border-[#D4AF37]/30 relative overflow-hidden">
      
      {/* Background Accent */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-3.5 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-10 sm:mb-16">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
            <span className="text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#721B27] font-semibold font-calligraphy">
              {badgeText}
            </span>
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-calligraphy text-[#2B070C] mb-2.5 font-bold">
            {titleText}
          </h2>
          
          <p className="text-xs sm:text-sm text-[#7A6F66] font-medium max-w-md mx-auto font-body-calligraphy">
            {subtitleText}
          </p>

          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-3"></div>
        </div>

        {/* Vertical Event Cards with Timeline */}
        <div className="space-y-6 sm:space-y-8 max-w-3xl mx-auto">
          {eventList.map((event, index) => (
            <div
              key={event.id || index}
              className={`bg-[#FFFDF9] rounded-[28px] sm:rounded-[36px] overflow-hidden border transition-all duration-300 shadow-[0_8px_30px_rgba(74,14,23,0.08)] flex flex-col md:flex-row ${
                event.featured
                  ? 'border-2 border-[#D4AF37] ring-2 ring-[#D4AF37]/25 shadow-[0_12px_40px_rgba(212,175,55,0.22)]'
                  : 'border border-[#D4AF37]/40'
              }`}
            >
              {/* Event Image Banner (Stack on mobile, left column on desktop) */}
              <div className="md:w-5/12 h-52 sm:h-64 md:h-auto relative overflow-hidden shrink-0">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-full object-cover filter contrast-[103%] hover:scale-105 transition-transform duration-700"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2B070C]/80 via-transparent to-transparent md:hidden" />
                
                {/* Event Badge Icon on Mobile */}
                <div className="absolute top-3 left-3 px-3 py-1 rounded-full bg-[#2B070C]/85 backdrop-blur-md border border-[#D4AF37]/60 text-xs font-semibold text-[#F3E5AB] flex items-center gap-1.5 shadow-md">
                  <Sparkles className="w-3 h-3 text-[#D4AF37]" />
                  <span>{prefixText} {index + 1}</span>
                </div>
              </div>

              {/* Event Details */}
              <div className="p-5 sm:p-7 md:w-7/12 flex flex-col justify-between">
                <div>
                  
                  {/* Title & Badge */}
                  <div className="flex items-center gap-2 mb-2">
                    {event.featured && (
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[#4A0E17] text-[#F3E5AB] border border-[#D4AF37]/60">
                        {mainEventText}
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl sm:text-2xl md:text-3xl font-calligraphy font-bold text-[#2B070C] mb-3 leading-snug">
                    {event.title}
                  </h3>

                  {/* Date, Time & Venue */}
                  <div className="space-y-2 mb-4 text-xs sm:text-sm text-[#4A3C37]">
                    <div className="flex items-center gap-2 font-semibold text-[#721B27]">
                      <Calendar className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{event.date}</span>
                    </div>

                    <div className="flex items-center gap-2 font-semibold text-[#721B27]">
                      <Clock className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{event.time}</span>
                    </div>

                    <div className="flex items-center gap-2 text-[#5C504A]">
                      <MapPin className="w-4 h-4 text-[#D4AF37] shrink-0" />
                      <span>{event.venue}</span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-[#7A6F66] leading-relaxed mb-5 font-body-calligraphy">
                    {event.desc}
                  </p>
                </div>

                {/* Actions: Add to Calendar & Google Directions */}
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t border-[#D4AF37]/25">
                  <a
                    href={createGoogleCalendarLink(event)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6F0] border border-[#D4AF37]/60 text-xs font-semibold text-[#2B070C] hover:bg-[#4A0E17] hover:text-[#F3E5AB] hover:border-[#4A0E17] transition-all cursor-pointer shadow-sm active:scale-95"
                  >
                    <CalendarPlus className="w-3.5 h-3.5 text-[#D4AF37]" />
                    <span>{addToCalText}</span>
                  </a>

                  <a
                    href={t.venue.mapShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF6F0] border border-[#D4AF37]/60 text-xs font-semibold text-[#2B070C] hover:bg-[#4A0E17] hover:text-[#F3E5AB] hover:border-[#4A0E17] transition-all cursor-pointer shadow-sm active:scale-95"
                  >
                    <ExternalLink className="w-3.5 h-3.5 text-[#D4AF37]" />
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
};
