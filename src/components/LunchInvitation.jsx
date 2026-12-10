import React, { memo } from 'react';
import { Clock } from 'lucide-react';

export const LunchInvitation = memo(({ t, lang = 'mr' }) => {
  const lunch = t.lunch || {};
  const isMr = lang === 'mr';

  const title = lunch.title || (isMr ? 'भोजन वेळ' : 'Lunch Time');
  const time = lunch.time || (isMr ? 'दुपारी १२ ते ३ वाजेपर्यंत' : '12:00 PM – 3:00 PM');
  const date = lunch.date || (isMr ? 'रविवार, २७ डिसेंबर २०२६' : 'Sunday, 27th December 2026');
  const venue = lunch.venue || (isMr ? 'रुक्मिणी पॅलेस मंगल कार्यालय, आगर खोरे' : 'Rukmini Palace Mangal Karyalay, Agar Khore');

  return (
    <section id="lunch" className="bg-[#FAF6F0] py-6 sm:py-8">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="mx-auto max-w-[540px] rounded-[24px] border-[2.5px] border-[#4A0E17] bg-[#F5EDE2] px-4 py-4 sm:px-6 sm:py-5 text-center shadow-[0_8px_24px_rgba(58,7,15,0.12)] ring-1 ring-[#D4AF37] ring-inset reveal-on-scroll">
          <h3 className="font-calligraphy text-xl sm:text-2xl text-[#2B070C]">
            {title}
          </h3>

          <div className="mt-2.5 inline-flex items-center justify-center gap-1.5 rounded-full bg-[#4A0E17] px-3.5 py-1 text-[11px] sm:text-xs font-bold text-[#F3E5AB]">
            <Clock className="h-3.5 w-3.5 text-[#D4AF37] shrink-0" />
            <span>{time}</span>
          </div>

          <p className="mt-2 text-[11px] sm:text-xs font-medium text-[#5C504A]">
            {date} • {venue}
          </p>
        </div>
      </div>
    </section>
  );
});

export default LunchInvitation;
