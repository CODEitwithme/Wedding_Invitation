import React from 'react';

/**
 * Top Decorative Section:
 * Features traditional floral artwork in maroon, red, gold and cream,
 * an ornamental Mughal/Rajasthani-style arch design in the center,
 * symmetrical floral decorations, gold patterns, and hanging chandeliers (jhumkas).
 */
export const InvitationHeader = () => {
  return (
    <div className="invitation-header-arch">
      <img
        src="/assets/invitation-arch-header.png"
        alt="Traditional Maharashtrian Wedding Royal Arch Header"
        className="w-full h-auto block filter contrast-[104%]"
        loading="eager"
      />
    </div>
  );
};

export default InvitationHeader;
