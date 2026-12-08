import React from 'react';
import { Phone } from 'lucide-react';

/**
 * Family Blessings, Contacts & Bottom Royal Palace Section:
 * - Invitation from family members
 * - Direct emergency/family contact pills
 * - Decorative Mughal/Rajasthani palace & inward-facing elephants crowning the base
 */
export const FamilyDetails = ({ t }) => {
  const familyBlessing = t.story?.invitationBlessing || t.footer?.families || 'निमंत्रक: समस्त बनकर परिवार व समस्त हजारे परिवार आणि आप्तेष्ट.';
  const contacts = t.venue?.contacts?.list || [
    { name: 'श्री. सुरेश बनकर', role: 'वधू पिता', phone: '+919800000000' },
    { name: 'श्री. तुकाराम हजारे', role: 'वर पिता', phone: '+919800000001' }
  ];

  return (
    <div>
      <div className="family-details-section">
        {/* Family Blessings */}
        <p className="family-invitation-text">
          {familyBlessing}
        </p>

        {/* Quick Contact Information Pills */}
        <div className="family-contacts-grid">
          {contacts.slice(0, 2).map((contact, idx) => (
            <a
              key={idx}
              href={`tel:${contact.phone}`}
              className="contact-pill"
              title={`Call ${contact.name}`}
            >
              <Phone className="w-3 h-3 text-[#721B27]" />
              <span className="font-semibold">{contact.name}</span>
              <span className="text-[#8C6D37] text-[10px]">({contact.role})</span>
            </a>
          ))}
        </div>
      </div>

      {/* Decorative Bottom Royal Ganapati Artwork */}
      <div className="invitation-palace-bottom py-3">
        <img
          src="/assets/ganapati-royal.png"
          alt="Shree Ganesh Royal Illustration"
          className="w-56 sm:w-64 mx-auto h-auto block drop-shadow-[0_2px_8px_rgba(74,14,23,0.12)]"
          loading="lazy"
        />
      </div>
    </div>
  );
};

export default FamilyDetails;
