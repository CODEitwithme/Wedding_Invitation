import React, { useState, useEffect, memo } from 'react';
import { Home, BookOpen, Calendar, Image as ImageIcon, MapPin } from 'lucide-react';

export const BottomNav = memo(({ t, lang }) => {
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { id: 'hero', label: t.nav.home || (lang === 'mr' ? 'मुख्य' : 'Home'), icon: Home, href: '#hero' },
    { id: 'story', label: t.nav.story, icon: BookOpen, href: '#story' },
    { id: 'details', label: t.nav.details, icon: Calendar, href: '#details' },
    { id: 'venue', label: t.nav.venue, icon: MapPin, href: '#venue' },
    { id: 'gallery', label: t.nav.gallery, icon: ImageIcon, href: '#gallery' },
  ];

  useEffect(() => {
    const sectionIds = ['hero', 'story', 'details', 'venue', 'gallery'];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0 || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        rootMargin: '-35% 0px -55% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav 
      className="fixed bottom-3.5 inset-x-3 sm:inset-x-6 z-40 md:hidden pointer-events-none"
      aria-label="Mobile Floating Navigation"
    >
      <div className="max-w-md mx-auto rounded-full bg-[#180306]/88 backdrop-blur-2xl border border-[#D4AF37]/35 shadow-[0_10px_35px_rgba(0,0,0,0.6)] px-1.5 xs:px-2 py-1.5 pointer-events-auto grid grid-cols-5 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 rounded-full transition-all duration-300 relative group cursor-pointer ${
                isActive 
                  ? 'bg-gradient-to-r from-[#D4AF37]/25 to-[#F3E5AB]/15 text-[#F3E5AB] border border-[#D4AF37]/50 shadow-sm' 
                  : 'text-[#D5C7B5]/75 hover:text-[#F3E5AB]'
              }`}
            >
              <div className={`transition-transform duration-200 ${isActive ? 'scale-110 text-[#D4AF37]' : ''}`}>
                <Icon className="w-4 h-4" />
              </div>
              
              <span className={`text-[9px] font-medium tracking-tight mt-0.5 truncate max-w-full ${
                isActive ? 'font-bold text-[#F3E5AB]' : 'font-normal'
              }`}>
                {item.label}
              </span>
            </a>
          );
        })}
      </div>
    </nav>
  );
});

export default BottomNav;
