import React from 'react';

/**
 * Bride and Groom Section:
 * Displayed in an elegant cream-colored box with a thin golden border,
 * presenting bride & groom hierarchy with the auspicious शुभमंगल सावधान divider.
 */
export const CoupleDetails = ({ t }) => {
  const bride = t.couple?.bride || {};
  const groom = t.couple?.groom || {};

  return (
    <div className="couple-details-box">
      {/* Inner hairline golden border */}
      <div className="couple-inner-border" />

      {/* ============================================================== */}
      {/* BRIDE SECTION (चि. सौ. कां. ऋचा)                               */}
      {/* ============================================================== */}
      <div className="relative z-10">
        <span className="person-salutation">
          {bride.salutation || 'चि. सौ. कां.'}
        </span>
        <h1 className="person-name">
          {bride.name || 'ऋचा'}
        </h1>
        <p className="person-parents">
          {bride.parents || 'सौ. सुषमा व श्री. सुरेश विष्णू बनकर यांची ज्येष्ठ सुकन्या'}
        </p>
        <p className="person-address">
          {bride.native || 'रा. सावतानगर (गणपती फाटा) डिंगोरे, ता. जुन्नर, जि. पुणे'}
        </p>
      </div>

      {/* ============================================================== */}
      {/* DECORATIVE SHUBHMANGAL SAVDHAN DIVIDER                          */}
      {/* ============================================================== */}
      <div className="shubhmangal-divider relative z-10">
        <span className="divider-line" />
        <span className="shubhmangal-pill">
          {t.common?.shubhmangalSavdhan || '॥ शुभमंगल सावधान ॥'}
        </span>
        <span className="divider-line" />
      </div>

      {/* ============================================================== */}
      {/* GROOM SECTION (चि. तुषार)                                      */}
      {/* ============================================================== */}
      <div className="relative z-10">
        <span className="person-salutation">
          {groom.salutation || 'चि.'}
        </span>
        <h1 className="person-name">
          {groom.name || 'तुषार'}
        </h1>
        <p className="person-parents">
          {groom.parents || 'सौ. शोभा व श्री. तुकाराम भिमाजी हजारे यांचे ज्येष्ठ चिरंजीव'}
        </p>
        <p className="person-address">
          {groom.native || 'रा. कन्हेरसर, ता. खेड, जि. पुणे'}
        </p>
      </div>
    </div>
  );
};

export default CoupleDetails;
