import React from 'react';

/**
 * Top Decorative Section:
 * Royal Maroon & Gold Paithani Header Band
 */
export const InvitationHeader = () => {
  return (
    <div className="relative w-full py-3 px-4 bg-gradient-to-r from-[#2B070C] via-[#4A0E17] to-[#2B070C] border-b-2 border-[#D4AF37] flex items-center justify-between select-none">
      <span className="text-[#D4AF37] text-xs">❖</span>
      <span className="text-[10px] sm:text-xs tracking-[0.25em] uppercase text-[#F3E5AB] font-serif font-bold">
        ॥ शुभविवाह निमंत्रण पत्रिका ॥
      </span>
      <span className="text-[#D4AF37] text-xs">❖</span>
    </div>
  );
};

export default InvitationHeader;
