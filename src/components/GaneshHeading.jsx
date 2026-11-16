import React from 'react';
import { ModernLogo } from './ModernLogo';

/**
 * Centered Invitation Content Section:
 * - श्री गणेशाय नमः
 * - अक्षते निमंत्रण
 * - Circular Ganesh emblem & calligraphic monogram
 */
export const GaneshHeading = ({ t, lang = 'mr' }) => {
  return (
    <div className="ganesh-heading-section">
      {/* 1. Auspicious Shree Ganesh Invocation */}
      <h2 className="shree-ganesh-title">
        {t.common?.shreeGanesh || '॥ श्री गणेशाय नमः ॥'}
      </h2>
      
      {/* 2. Akshata / Cordial Invitation Subheading */}
      <p className="akshata-nimantran-subtitle">
        {t.common?.akshataNimantran || (lang === 'mr' ? '॥ अक्षते निमंत्रण ॥' : '॥ CORDIAL INVITATION ॥')}
      </p>

      {/* 3. Circular Ganesh Emblem & Monogram */}
      <div className="ganesh-emblem-wrapper">
        {/* Sacred Traditional Ganesha Coin */}
        <div className="ganesh-coin" title="॥ श्री गणेश ॥">
          <img
            src="/assets/ganesh-symbol.png"
            alt="Shree Ganesh Symbol"
            className="w-full h-full object-contain"
            loading="eager"
          />
        </div>

        {/* Couple's Monogram Emblem */}
        <ModernLogo size="sm" lang={lang} theme="light" />
      </div>
    </div>
  );
};

export default GaneshHeading;
