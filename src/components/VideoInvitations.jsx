import React, { useState, useRef } from 'react';
import { Play, Download, Sparkles, Share2, Eye } from 'lucide-react';

export function VideoInvitations({ lang = 'mr' }) {
  const [activeTab, setActiveTab] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const videos = [
    {
      id: 'v1',
      titleMr: 'व्हर्जन १: फेअरीटेल गार्डन व लोटस लेक',
      titleEn: 'Version 1: Fairytale Garden & Lotus Lake',
      subtitleMr: 'कमळाचे तळे, पोहणारे राजहंस आणि फुलांची सुंदर सजावट',
      subtitleEn: 'Scenic Lotus Pond, Swimming Swans & Romantic Floral Arch',
      src: '/wedding_invitation_v1_garden.mp4',
      poster: '/preview_v1.png',
      themeBadgeMr: 'गार्डन रोमान्स',
      themeBadgeEn: 'Garden Romance',
      accentColor: 'from-[#D4AF37]/20 to-[#8B2252]/10',
      badgeBorder: 'border-[#8B2252]/40 text-[#8B2252]',
      descMr: 'रेफरन्स १ वर आधारित - निसर्गरम्य पार्श्वभूमी, कमळांचे तळे आणि पोहणारे राजहंस.'
    },
    {
      id: 'v2',
      titleMr: 'व्हर्जन २: रॉयल स्टारलाईट व क्रिस्टल झुंबर',
      titleEn: 'Version 2: Royal Starlight & Crystal Chandelier',
      subtitleMr: 'मध्यरात्रीचे निळे आकाश, तेजस्वी झुंबर व स्टेज लाईट्स',
      subtitleEn: 'Midnight Sapphire Skies, Glowing Chandeliers & Stage Lights',
      src: '/wedding_invitation_v2_starlight.mp4',
      poster: '/preview_v2.png',
      themeBadgeMr: 'रॉयल स्टारलाईट',
      themeBadgeEn: 'Royal Starlight',
      accentColor: 'from-[#0A1938]/30 to-[#D4AF37]/20',
      badgeBorder: 'border-[#1E3A8A]/40 text-[#1E3A8A]',
      descMr: 'रेफरन्स २ वर आधारित - भव्य झुंबर, स्टेज लाईट्स आणि रात्रीचे तारे.'
    },
    {
      id: 'v3',
      titleMr: 'व्हर्जन ३: पारंपरिक पेशवेकालीन राजवाडा',
      titleEn: 'Version 3: Authentic Peshwai Marathi Heritage',
      subtitleMr: 'पारंपरिक झरोका, कमळांची नक्षी व अस्सल मराठी लग्नपत्रिका',
      subtitleEn: 'Classic Scalloped Jharokha, Stone Lotus Balcony & Marathi Calligraphy',
      src: '/wedding_invitation_v3_marathi.mp4',
      poster: '/preview_v3.png',
      themeBadgeMr: 'पेशवेकालीन वारसा',
      themeBadgeEn: 'Peshwai Heritage',
      accentColor: 'from-[#D4AF37]/20 to-[#8B1C28]/15',
      badgeBorder: 'border-[#8B1C28]/40 text-[#8B1C28]',
      descMr: 'रेफरन्स ३ वर आधारित - अस्सल मराठी लग्नपत्रिका, बाल्कनी आणि कमळांची सजावट.'
    }
  ];

  const current = videos[activeTab];

  const handleTabChange = (idx) => {
    setActiveTab(idx);
    setIsPlaying(false);
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(err => console.warn("Video play error:", err));
    }
  };

  return (
    <section id="animated-invitations" className="relative py-16 px-4 sm:px-6 max-w-5xl mx-auto scroll-mt-20">
      {/* Royal Header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full border border-[#D4AF37]/60 bg-[#D4AF37]/10 text-[#8B1C28] text-xs sm:text-sm font-semibold tracking-wide uppercase mb-3">
          <Sparkles className="w-4 h-4 text-[#D4AF37]" />
          {lang === 'mr' ? 'व्हिडिओ निमंत्रण पत्रिका' : 'Animated Video Invitations'}
        </div>
        <h2 className="text-2xl sm:text-4xl font-serif font-bold text-[#2B070C] tracking-wide mb-2">
          {lang === 'mr' ? '३ विशेष अॅनिमेटेड लग्नपत्रिका व्हिडिओ' : '3 Exclusive Animated Wedding Videos'}
        </h2>
        <p className="text-sm sm:text-base text-[#553020] max-w-2xl mx-auto font-sans opacity-90">
          {lang === 'mr'
            ? 'ऋचा आणि तुषार यांच्या लग्नपत्रिकेचे ३ खास व्हर्जन्स - प्रत्येक व्हिडिओची वेगळी कथा, संगीत व डिझाइन!'
            : 'Explore 3 distinct animated wedding invitation videos featuring Richa & Tushar with custom music and storytelling!'}
        </p>
      </div>

      {/* 3 Tabs Selection */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-8">
        {videos.map((vid, idx) => {
          const isSelected = activeTab === idx;
          return (
            <button
              key={vid.id}
              onClick={() => handleTabChange(idx)}
              className={`p-3.5 sm:p-4 rounded-2xl text-left transition-all duration-300 border flex flex-col justify-between cursor-pointer ${isSelected
                ? 'bg-gradient-to-br from-[#FFFDF9] to-[#F9EFE2] border-[#D4AF37] shadow-lg shadow-[#D4AF37]/20 ring-2 ring-[#D4AF37]/50'
                : 'bg-white/70 hover:bg-white/95 border-[#D4AF37]/25 hover:border-[#D4AF37]/60 shadow-sm'
                }`}
            >
              <div>
                <span className={`inline-block px-2.5 py-0.5 rounded-full text-xs font-semibold border mb-2 ${vid.badgeBorder}`}>
                  {lang === 'mr' ? vid.themeBadgeMr : vid.themeBadgeEn}
                </span>
                <h3 className="font-serif font-bold text-sm sm:text-base text-[#2B070C] leading-snug">
                  {lang === 'mr' ? vid.titleMr : vid.titleEn}
                </h3>
                <p className="text-xs text-[#553020]/80 mt-1 line-clamp-2">
                  {lang === 'mr' ? vid.subtitleMr : vid.subtitleEn}
                </p>
              </div>
              <div className="mt-3 flex items-center gap-1.5 text-xs font-semibold text-[#8B1C28]">
                <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
                {isSelected ? (lang === 'mr' ? 'सध्या निवडलेला' : 'Active View') : (lang === 'mr' ? 'पहा' : 'Watch')}
              </div>
            </button>
          );
        })}
      </div>

      {/* Main Video Showcase Frame (9:16 vertical ratio with luxury mobile frame) */}
      <div className="relative max-w-sm sm:max-w-md mx-auto bg-gradient-to-b from-[#2B070C] to-[#140205] rounded-3xl p-3 sm:p-4 shadow-2xl border-4 border-[#D4AF37]/60">
        {/* Phone Speaker & Camera Notch */}
        <div className="w-24 h-4 bg-black/60 rounded-full mx-auto mb-2 flex items-center justify-center">
          <div className="w-3 h-3 bg-white/20 rounded-full mr-2"></div>
          <div className="w-10 h-1.5 bg-white/10 rounded-full"></div>
        </div>

        {/* Video Canvas Container */}
        <div className="relative aspect-[9/16] rounded-2xl overflow-hidden bg-black shadow-inner">
          <video
            key={current.id}
            ref={videoRef}
            src={current.src}
            poster={current.poster}
            playsInline
            controls
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
            className="w-full h-full object-cover"
          />

          {/* Big Play Button Overlay when paused */}
          {!isPlaying && (
            <div
              onClick={togglePlay}
              className="absolute inset-0 bg-black/30 flex items-center justify-center cursor-pointer transition-opacity hover:bg-black/20"
            >
              <div className="w-16 h-16 rounded-full bg-[#8B1C28]/90 border-2 border-[#D4AF37] flex items-center justify-center shadow-xl text-[#FFE89E] transform hover:scale-110 transition-transform">
                <Play className="w-8 h-8 ml-1 fill-current" />
              </div>
            </div>
          )}
        </div>

        {/* Video Info & Download Bar below player */}
        <div className="mt-4 pt-3 border-t border-[#D4AF37]/30 flex items-center justify-between gap-3 text-white">
          <div className="min-w-0 flex-1">
            <h4 className="font-serif font-bold text-sm text-[#FFE89E] truncate">
              {lang === 'mr' ? current.titleMr : current.titleEn}
            </h4>
            <p className="text-xs text-[#FFECD2]/75 truncate">
              {lang === 'mr' ? current.subtitleMr : current.subtitleEn}
            </p>
          </div>

          <a
            href={current.src}
            download={`Richa_Tushar_Wedding_Invite_${current.id.toUpperCase()}.mp4`}
            className="flex items-center gap-1.5 bg-gradient-to-r from-[#D4AF37] to-[#B8860B] hover:from-[#E5C158] hover:to-[#D4AF37] text-[#2B070C] px-3.5 py-2 rounded-xl text-xs font-bold shadow-md hover:shadow-lg transition-all shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            {lang === 'mr' ? 'डाउनलोड' : 'Download'}
          </a>
        </div>
      </div>

      {/* Direct WhatsApp Share Helper */}
      <div className="mt-8 text-center">
        <a
          href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
            (lang === 'mr'
              ? '🌸 ऋतबंध • शुभविवाह निमंत्रण - ऋचा आणि तुषार! आमचे विशेष लग्नपत्रिका व्हिडिओ येथे पहा: '
              : '🌸 Rutabandha • Wedding Invitation - Richa & Tushar! Watch our animated wedding videos here: ') +
            (typeof window !== 'undefined' ? window.location.href : '')
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#25D366] hover:bg-[#20ba59] text-white text-sm font-bold shadow-md hover:shadow-lg transition-all cursor-pointer"
        >
          <Share2 className="w-4 h-4" />
          {lang === 'mr' ? 'व्हॉट्सअॅपवर व्हिडिओ शेअर करा' : 'Share Video on WhatsApp'}
        </a>
      </div>
    </section>
  );
}

export default VideoInvitations;
