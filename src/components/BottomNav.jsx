import React, { useState, useEffect } from 'react';
import { Home, BookOpen, Calendar, Image as ImageIcon, MapPin } from 'lucide-react';

export const BottomNav = ({ t, lang }) => {
  const [activeSection, setActiveSection] = useState('hero');

  const navItems = [
    { id: 'hero', label: t.nav.home || (lang === 'mr' ? 'मुख्य' : 'Home'), icon: Home, href: '#hero' },
    { id: 'story', label: t.nav.story, icon: BookOpen, href: '#story' },
    { id: 'details', label: t.nav.details, icon: Calendar, href: '#details' },
    { id: 'venue', label: t.nav.venue, icon: MapPin, href: '#venue' },
    { id: 'gallery', label: t.nav.gallery, icon: ImageIcon, href: '#gallery' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'story', 'details', 'venue', 'gallery'];
      const scrollY = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-[#2B070C]/92 backdrop-blur-xl border-t border-[#D4AF37]/35 shadow-[0_-10px_35px_rgba(0,0,0,0.45)] px-2 pt-2 pb-[max(0.6rem,env(safe-area-inset-bottom))]"
      aria-label="Mobile Navigation"
    >
      <div className="max-w-md mx-auto grid grid-cols-5 gap-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeSection === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              className={`flex flex-col items-center justify-center py-1 rounded-xl transition-all duration-300 relative group cursor-pointer ${
                isActive 
                  ? 'text-[#F3E5AB]' 
                  : 'text-[#D5C7B5]/70 hover:text-[#F3E5AB]'
              }`}
            >
              {/* Active Indicator Top Glow Dot */}
              {isActive && (
                <span className="absolute -top-1 w-5 h-1 rounded-full bg-gradient-to-r from-[#D4AF37] to-[#F3E5AB] shadow-[0_0_8px_#D4AF37]" />
              )}
              
              <div className={`p-1 rounded-full transition-transform duration-200 ${isActive ? 'scale-110 bg-[#D4AF37]/20 text-[#D4AF37]' : ''}`}>
                <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              
              <span className={`text-[9px] sm:text-[10px] font-medium tracking-tight mt-0.5 truncate max-w-full ${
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
};
