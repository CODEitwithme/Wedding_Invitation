import React from 'react';
import { Calendar, Clock, MapPin, Navigation } from 'lucide-react';

/**
 * Additional Wedding Information Section:
 * - Invitation message / connector
 * - Event title (शुभविवाह सोहळा)
 * - Auspicious Muhurt date & time
 * - Wedding venue & direct navigation
 */
export const WeddingDetails = ({ t, lang = 'mr' }) => {
  const venue = t.venue || {};
  const hero = t.hero || {};
  const mapUrl = venue.mapShareUrl || 'https://share.google/IAyx67KcyQf00X6VQ';

  return (
    <div className="wedding-details-section">
      {/* 1. Invitee Connector */}
      <span className="invitee-connector">
        {t.story?.inviteeConnector || (lang === 'mr' ? 'यांचा' : 'cordially invite your gracious presence to the')}
      </span>

      {/* 2. Main Ceremony Title */}
      <h2 className="ceremony-main-title">
        ॥ {hero.eventTitle || (lang === 'mr' ? 'शुभविवाह सोहळा' : 'Wedding Ceremony')} ॥
      </h2>

      {/* 3. Auspicious Muhurt Date & Time Ribbon */}
      <div className="muhurt-ribbon">
        <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
        <span>{hero.dateFull || 'रविवार, दि. २७/१२/२०२६'}</span>
        <span className="text-[#D4AF37]">•</span>
        <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
        <span>{hero.time || 'दुपारी ३ वा. ३३ मि. (शुभमुहूर्त)'}</span>
      </div>

      {/* 4. Wedding Venue Link & Address */}
      <div>
        <a
          href={mapUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="venue-card-link"
          title="Google Maps दिशानिर्देश"
        >
          <MapPin className="w-3.5 h-3.5 text-[#721B27]" />
          <span>{t.story?.locationBadge || venue.name || 'रुक्मिणी पॅलेस मंगल कार्यालय, आगर खोरे'}</span>
          <Navigation className="w-3 h-3 text-[#D4AF37]" />
        </a>

        <p className="venue-address-text">
          {venue.address || 'मु. पो. आगर खोरे, ता. जुन्नर, जि. पुणे - ४१०५०२.'}
        </p>
      </div>
    </div>
  );
};

export default WeddingDetails;
