import React, { useState, useEffect, memo } from 'react';

export const Countdown = memo(({ t }) => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const targetDate = new Date(t.countdown.targetIso).getTime();

    const update = () => {
      const now = Date.now();
      const difference = targetDate - now;

      const next = difference > 0
        ? {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
            seconds: Math.floor((difference % (1000 * 60)) / 1000),
          }
        : { days: 0, hours: 0, minutes: 0, seconds: 0 };

      setTimeLeft((prev) =>
        prev.days === next.days &&
        prev.hours === next.hours &&
        prev.minutes === next.minutes &&
        prev.seconds === next.seconds
          ? prev
          : next
      );
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, [t.countdown.targetIso]);

  return (
    <section id="countdown" className="bg-[#2B070C] py-8 sm:py-12 border-y border-[#D4AF37]/35 relative overflow-hidden">
      
      {/* Background Subtle Gold Shimmer */}
      <div className="absolute inset-0 bg-radial-gradient from-[#4A0E17]/40 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-4xl mx-auto px-3 sm:px-6 relative z-10 reveal-on-scroll">
        
        {/* Section Heading */}
        <div className="text-center mb-4 sm:mb-6">
          <div className="inline-flex items-center gap-2">
            <span className="h-[1px] w-6 bg-[#D4AF37]/60" />
            <span className="text-[10px] sm:text-xs font-calligraphy tracking-[0.3em] uppercase text-[#F3E5AB] font-semibold">
              {t.countdown.title}
            </span>
            <span className="h-[1px] w-6 bg-[#D4AF37]/60" />
          </div>
        </div>

        {/* 4 Cards Grid - Fully responsive on 360px */}
        <div className="grid grid-cols-4 gap-2 sm:gap-4 md:gap-6 text-center font-calligraphy">
          
          {[
            { val: timeLeft.days, label: t.countdown.days },
            { val: timeLeft.hours, label: t.countdown.hours },
            { val: timeLeft.minutes, label: t.countdown.minutes },
            { val: timeLeft.seconds, label: t.countdown.seconds },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-b from-[#3E0A14] to-[#25050A] p-2 xs:p-2.5 sm:p-5 rounded-2xl sm:rounded-3xl shadow-[0_6px_25px_rgba(0,0,0,0.4)] border border-[#D4AF37]/40 relative overflow-hidden group hover:border-[#D4AF37] card-royal-lift transition-all"
            >
              {/* Top Gold Accent Line */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-6 sm:w-10 h-[2px] bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent group-hover:w-16 transition-all" />
              
              <div 
                className="text-lg xs:text-2xl sm:text-4xl md:text-5xl font-bold mb-0.5 sm:mb-1 text-[#F3E5AB] tracking-tight font-serif tabular-nums drop-shadow-[0_2px_8px_rgba(212,175,55,0.3)] transition-colors duration-200"
              >
                {String(item.val).padStart(2, '0')}
              </div>
              
              <div className="text-[9.5px] xs:text-[10px] sm:text-xs font-body-calligraphy text-[#EADFC9]/90 uppercase tracking-normal xs:tracking-wider sm:tracking-widest font-semibold truncate">
                {item.label}
              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
});

