import React from 'react';

/**
 * Ambient Falling Akshata & Rose Petals
 * Lightweight CSS-only particle drift for a cinematic, royal wedding atmosphere.
 */
export const AmbientPetals = () => {
  // 12 staggered petal particles with varied paths, sizes, and speeds
  const petals = [
    { id: 1, left: '8%', delay: '0s', duration: '14s', size: 'w-3 h-4', color: 'bg-[#B82E44]/75', rotate: 'rotate-45' },
    { id: 2, left: '18%', delay: '4s', duration: '18s', size: 'w-2.5 h-3', color: 'bg-[#D4AF37]/80', rotate: 'rotate-12' },
    { id: 3, left: '28%', delay: '2s', duration: '15s', size: 'w-3.5 h-4.5', color: 'bg-[#961C2E]/70', rotate: 'rotate-90' },
    { id: 4, left: '42%', delay: '6s', duration: '20s', size: 'w-2 h-2.5', color: 'bg-[#F59E0B]/75', rotate: 'rotate-60' },
    { id: 5, left: '55%', delay: '1s', duration: '16s', size: 'w-3 h-4', color: 'bg-[#B82E44]/80', rotate: 'rotate-30' },
    { id: 6, left: '68%', delay: '8s', duration: '17s', size: 'w-2.5 h-3.5', color: 'bg-[#D4AF37]/70', rotate: 'rotate-75' },
    { id: 7, left: '78%', delay: '3s', duration: '19s', size: 'w-3.5 h-5', color: 'bg-[#801423]/75', rotate: 'rotate-15' },
    { id: 8, left: '88%', delay: '7s', duration: '15s', size: 'w-2.5 h-3', color: 'bg-[#F59E0B]/80', rotate: 'rotate-45' },
    { id: 9, left: '94%', delay: '5s', duration: '18s', size: 'w-3 h-4', color: 'bg-[#B82E44]/70', rotate: 'rotate-120' },
  ];

  return (
    <div 
      className="fixed inset-0 pointer-events-none z-20 overflow-hidden" 
      aria-hidden="true"
    >
      {petals.map((p) => (
        <span
          key={p.id}
          className={`absolute top-[-40px] rounded-[60%_40%_60%_40%] shadow-sm ${p.size} ${p.color} ${p.rotate} animate-petal-drift`}
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
          }}
        />
      ))}
    </div>
  );
};

export default AmbientPetals;
