import React from 'react';
import '../styles/invitation.css';
import { InvitationHeader } from './InvitationHeader';
import { GaneshHeading } from './GaneshHeading';
import { CoupleDetails } from './CoupleDetails';
import { WeddingDetails } from './WeddingDetails';
import { FamilyDetails } from './FamilyDetails';

/**
 * Master Traditional Maharashtrian Wedding Invitation Card Component
 * - Deep Maroon & Antique Gold color scheme
 * - Continuous royal gold fluted pillars on left & right
 * - Authentic cream parchment textured body
 * - Rounded upper corners with double-line golden & maroon borders
 * - Responsive clamp() typography & natural vertical scrolling
 */
export const WeddingInvitation = ({ t, lang = 'mr' }) => {
  return (
    <div className="traditional-invitation-wrapper my-6 sm:my-8 px-2 sm:px-0">
      <div className="royal-invitation-card">
        {/* 1. TOP DECORATIVE SECTION: Ornamental Arch & Velvet Chandelier Tapestry */}
        <InvitationHeader />

        {/* 2. INVITATION CONTENT: Inside Continuous Gold Pillars & Cream Parchment */}
        <div className="invitation-body-container">
          {/* Authentic Left Fluted Pillar */}
          <div className="invitation-pillar-left" />

          {/* Authentic Right Fluted Pillar */}
          <div className="invitation-pillar-right" />

          {/* Centered Religious Shree Ganesh Section */}
          <GaneshHeading t={t} lang={lang} />

          {/* Bride and Groom Information Box */}
          <CoupleDetails t={t} lang={lang} />

          {/* Additional Wedding Ceremony & Venue Details */}
          <WeddingDetails t={t} lang={lang} />

          {/* Family Blessings, Contacts & Bottom Royal Palace Pavilion */}
          <FamilyDetails t={t} lang={lang} />
        </div>
      </div>
    </div>
  );
};

export default WeddingInvitation;
