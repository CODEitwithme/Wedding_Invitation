import React from 'react';

/**
 * Signature Royal Monogram Logo (ऋ • त)
 * Used consistently across both Marathi (mr) and English (en)
 */
export const ModernLogo = ({ 
  size = 'md', 
  theme = 'dark', // 'dark' (on hero/footer/maroon) or 'light' (on cream card)
  className = '' 
}) => {
  const sizeClasses = {
    xs: 'w-7 h-7 sm:w-8 sm:h-8 border-[1.5px]',
    sm: 'w-9 h-9 sm:w-10 sm:h-10 border-[1.5px]',
    hero: 'w-11 h-11 xs:w-13 xs:h-13 sm:w-16 sm:h-16 md:w-20 md:h-20 border-[1.5px] sm:border-2',
    md: 'w-16 h-16 sm:w-20 sm:h-20 border-2',
    lg: 'w-24 h-24 sm:w-28 sm:h-28 border-2 sm:border-3',
    xl: 'w-32 h-32 sm:w-36 sm:h-36 border-3 sm:border-4',
  };

  const ringClasses = sizeClasses[size] || sizeClasses.md;
  const isLight = theme === 'light';

  return (
    <div className={`relative inline-flex items-center justify-center select-none group ${className}`}>
      {/* Ambient Gold Radial Glow */}
      <div 
        className={`absolute -inset-1 rounded-full transition-opacity duration-500 pointer-events-none ${
          isLight 
            ? 'bg-[#D4AF37]/25 blur-sm opacity-60 group-hover:opacity-100' 
            : 'bg-gradient-to-tr from-[#D4AF37]/45 via-[#FCF6BA]/35 to-[#AA771C]/30 blur-md opacity-75 group-hover:opacity-100'
        }`} 
      />

      {/* Royal Circular Seal / Medallion */}
      <div
        className={`hero-logo-ring relative rounded-full overflow-hidden flex items-center justify-center transition-all duration-300 border-[#D4AF37] ${ringClasses} ${
          isLight
            ? 'bg-[#FFFDF9] shadow-[0_4px_16px_rgba(74,14,23,0.12),inset_0_0_8px_rgba(212,175,55,0.2)] hover:border-[#AA771C]'
            : 'bg-[#250408] shadow-[0_6px_24px_rgba(0,0,0,0.5),inset_0_0_12px_rgba(212,175,55,0.3)] hover:scale-105'
        }`}
      >
        <img
          src="/couple-logo.png"
          alt="ऋ • त (Richa & Tushar)"
          className="w-full h-full object-cover transform scale-[1.04] transition-transform duration-500 group-hover:scale-110"
          loading="eager"
        />
      </div>
    </div>
  );
};

export default ModernLogo;
