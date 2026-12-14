import React, { memo } from 'react';
import { Clock } from 'lucide-react';

export const LunchInvitation = memo(({ t, lang = 'mr' }) => {
  const lunch = t.lunch || {};
  const isMr = lang === 'mr';

  const title = lunch.title || (isMr ? 'भोजन वेळ' : 'Lunch Time');
  const time = lunch.time || (isMr ? 'दुपारी १२ ते ३ वाजेपर्यंत' : '12:00 PM – 3:00 PM');

  return (
    <section id="lunch" className="bg-[#FAF6F0] py-4 sm:py-6">
      <div className="mx-auto max-w-4xl lg:max-w-5xl px-4 sm:px-6">
        <div className="mx-auto max-w-[540px] lg:max-w-none rounded-[24px] border-[2.5px] border-[#4A0E17] bg-[#F5EDE2] px-4 py-4 sm:px-6 sm:py-5 lg:px-8 lg:py-4 text-center lg:text-left lg:flex lg:items-center lg:justify-between lg:gap-6 shadow-[0_8px_24px_rgba(58,7,15,0.12)] ring-1 ring-[#D4AF37] ring-inset reveal-on-scroll">
          <h3 className="font-calligraphy text-xl sm:text-2xl text-[#2B070C]">
            {title}
          </h3>

          <div className="mt-2.5 lg:mt-0 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4A0E17] px-3.5 py-1 lg:px-5 lg:py-2 text-[11px] sm:text-xs lg:text-sm font-bold text-[#F3E5AB] shrink-0">
            <Clock className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
            <span>{time}</span>
          </div>
        </div>
      </div>
    </section>
  );
});

export default LunchInvitation;
