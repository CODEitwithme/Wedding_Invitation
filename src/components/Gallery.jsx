import React, { useState, useEffect, useRef, useCallback, memo } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Play,
  Pause,
  Maximize2,
  Sparkles,
  SlidersHorizontal,
  Volume2,
  VolumeX
} from 'lucide-react';
import { triggerAkshataShower } from '../utils/confetti';

// 28 Curated Blended Photos (Traditional & Modern)
const blendedPhotos = [
  {
    id: 'p1',
    src: '/Photo/Traditional/traditional-1.jpg',
    aspect: 'landscape',
    titleMr: 'पारंपरिक साज आणि सोयरीक',
    titleEn: 'Traditional Grace & Union',
    tagMr: 'पारंपरिक साज',
    tagEn: 'Heritage',
  },
  {
    id: 'p2',
    src: '/Photo/Mordern/modern-10.jpeg',
    aspect: 'portrait',
    titleMr: 'निसर्गाच्या कुशीत गोड संवाद',
    titleEn: 'Moments in Nature',
    tagMr: 'मॉडर्न रोमान्स',
    tagEn: 'Modern Romance',
  },
  {
    id: 'p3',
    src: '/Photo/Traditional/traditional-2.jpg',
    aspect: 'portrait',
    titleMr: 'हळुवार मिठी आणि प्रेम',
    titleEn: 'Gentle Embrace',
    tagMr: 'हृदयाचे सूर',
    tagEn: 'Soulmates',
  },
  {
    id: 'p4',
    src: '/Photo/Mordern/modern-1.jpeg',
    aspect: 'portrait',
    titleMr: 'खळाळते हास्य आणि आनंद',
    titleEn: 'Candid Smiles & Joy',
    tagMr: 'गोड हास्य',
    tagEn: 'Candid Joy',
  },
  {
    id: 'p5',
    src: '/Photo/Traditional/traditional-10.jpg',
    aspect: 'landscape',
    titleMr: 'हातात हात आणि मेहंदीची वेल',
    titleEn: 'Hands Entwined in Love',
    tagMr: 'ऋणानुबंध',
    tagEn: 'Eternal Bond',
  },
  {
    id: 'p6',
    src: '/Photo/Mordern/modern-6.jpeg',
    aspect: 'portrait',
    titleMr: 'आनंदाचे पिवळेधमक रंग',
    titleEn: 'Vibrant Colors of Happiness',
    tagMr: 'उत्साह',
    tagEn: 'Celebration',
  },
  {
    id: 'p7',
    src: '/Photo/Traditional/traditional-12.jpg',
    aspect: 'landscape',
    titleMr: 'नव्या आयुष्याची आनंदी वाटचाल',
    titleEn: 'Walking Together Towards Forever',
    tagMr: 'नवी सुरुवात',
    tagEn: 'New Journey',
  },
  {
    id: 'p8',
    src: '/Photo/Traditional/traditional-15.jpg',
    aspect: 'portrait',
    titleMr: 'मनातील गूज आणि नजरेची भाषा',
    titleEn: 'Language of the Eyes',
    tagMr: 'नजरेची भाषा',
    tagEn: 'Silent Glance',
  },
  {
    id: 'p9',
    src: '/Photo/Mordern/modern-13.jpeg',
    aspect: 'portrait',
    titleMr: 'दोन जीवांचे अतुट मिलन',
    titleEn: 'A Sacred Connection',
    tagMr: 'अतुट बंधन',
    tagEn: 'Forever Love',
  },
  {
    id: 'p10',
    src: '/Photo/Traditional/traditional-7.jpg',
    aspect: 'portrait',
    titleMr: 'राजेशाही थाट आणि देखणे रूप',
    titleEn: 'Royal Splendor',
    tagMr: 'राजेशाही',
    tagEn: 'Royalty',
  },
  {
    id: 'p11',
    src: '/Photo/Mordern/modern-7.jpeg',
    aspect: 'portrait',
    titleMr: 'हळुवार क्षण आणि जिव्हाळा',
    titleEn: 'Tender Moments',
    tagMr: 'जिव्हाळा',
    tagEn: 'Affection',
  },
  {
    id: 'p12',
    src: '/Photo/Traditional/traditional-17.jpg',
    aspect: 'landscape',
    titleMr: 'एकमेकांच्या साथीने',
    titleEn: 'Side by Side Forever',
    tagMr: 'साथीदार',
    tagEn: 'Partners for Life',
  },
  {
    id: 'p13',
    src: '/Photo/Mordern/modern-2.jpeg',
    aspect: 'portrait',
    titleMr: 'प्रेममय सांज आणि आठवणी',
    titleEn: 'Romantic Golden Hour',
    tagMr: 'सांजवेळ',
    tagEn: 'Golden Hour',
  },
  {
    id: 'p14',
    src: '/Photo/Traditional/traditional-4.jpg',
    aspect: 'portrait',
    titleMr: 'महाराष्ट्रीयन संस्कृतीचा अभिमान',
    titleEn: 'Cultural Pride of Maharashtra',
    tagMr: 'संस्कृती',
    tagEn: 'Heritage',
  },
  {
    id: 'p15',
    src: '/Photo/Mordern/modern-3.jpeg',
    aspect: 'portrait',
    titleMr: 'हृदयातील भाव आणि हास्य',
    titleEn: 'Expressions of the Heart',
    tagMr: 'भावमुद्रा',
    tagEn: 'Emotions',
  },
  {
    id: 'p16',
    src: '/Photo/Traditional/traditional-16.jpg',
    aspect: 'landscape',
    titleMr: 'समृद्धी आणि सुखाचे क्षण',
    titleEn: 'Moments of Bliss & Abundance',
    tagMr: 'समृद्धी',
    tagEn: 'Bliss',
  },
  {
    id: 'p17',
    src: '/Photo/Mordern/modern-11.jpeg',
    aspect: 'portrait',
    titleMr: 'निर्मळ हास्य आणि आनंद',
    titleEn: 'Pure Joy & Candid Smile',
    tagMr: 'हास्यतरंग',
    tagEn: 'Happiness',
  },
  {
    id: 'p18',
    src: '/Photo/Traditional/traditional-8.jpg',
    aspect: 'portrait',
    titleMr: 'वचनांची सुंदर गुंफण',
    titleEn: 'Sacred Promises',
    tagMr: 'वचनबंध',
    tagEn: 'Vows',
  },
  {
    id: 'p19',
    src: '/Photo/Traditional/traditional-9.jpg',
    aspect: 'portrait',
    titleMr: 'सौभाग्याचे लेणे आणि आशिर्वाद',
    titleEn: 'Grace & Blessings',
    tagMr: 'सौभाग्य',
    tagEn: 'Grace',
  },
  {
    id: 'p20',
    src: '/Photo/Mordern/modern-8.jpeg',
    aspect: 'portrait',
    titleMr: 'आनंदी फेरफटका',
    titleEn: 'Joyful Stroll',
    tagMr: 'प्रसन्न मन',
    tagEn: 'Joyful',
  },
  {
    id: 'p21',
    src: '/Photo/Traditional/traditional-21.jpg',
    aspect: 'portrait',
    titleMr: 'महाराष्ट्रीयन राजेशाही साज',
    titleEn: 'Royal Maharashtrian Look',
    tagMr: 'राजेशाही',
    tagEn: 'Royalty',
  },
  {
    id: 'p22',
    src: '/Photo/Mordern/modern-4.jpeg',
    aspect: 'portrait',
    titleMr: 'स्वप्नवत क्षण',
    titleEn: 'Dreamy Moments',
    tagMr: 'स्वप्नवेल',
    tagEn: 'Dreams',
  },
  {
    id: 'p23',
    src: '/Photo/Traditional/traditional-6.jpg',
    aspect: 'portrait',
    titleMr: 'हृदयातील आनंद',
    titleEn: 'Joy from the Heart',
    tagMr: 'आनंद',
    tagEn: 'Pure Joy',
  },
  {
    id: 'p24',
    src: '/Photo/Mordern/modern-5.jpeg',
    aspect: 'portrait',
    titleMr: 'एकमेकांच्या विश्वात',
    titleEn: 'In Our Own World',
    tagMr: 'एकत्र',
    tagEn: 'Together',
  },
  {
    id: 'p25',
    src: '/Photo/Traditional/traditional-11.jpg',
    aspect: 'portrait',
    titleMr: 'प्रेमाची अनोखी व्याख्या',
    titleEn: 'Definition of Love',
    tagMr: 'सख्य',
    tagEn: 'Harmony',
  },
  {
    id: 'p26',
    src: '/Photo/Mordern/modern-9.jpeg',
    aspect: 'portrait',
    titleMr: 'गोड आठवणींचा ठेवा',
    titleEn: 'Treasured Memories',
    tagMr: 'आठवणी',
    tagEn: 'Memories',
  },
  {
    id: 'p27',
    src: '/Photo/Traditional/traditional-18.jpg',
    aspect: 'portrait',
    titleMr: 'लग्नसोहळ्याची गोड चाहूल',
    titleEn: 'Anticipation of the Big Day',
    tagMr: 'चाहूल',
    tagEn: 'Celebration',
  },
  {
    id: 'p28',
    src: '/Photo/Traditional/traditional-5.jpg',
    aspect: 'portrait',
    titleMr: 'आशिर्वादाची सावली',
    titleEn: 'Shelter of Blessings',
    tagMr: 'आशिर्वाद',
    tagEn: 'Blessings',
  },
];

// Exclusive Curated Widescreen Horizontal Photos for Cinematic Reel (Zero Side Gaps)
const horizontalReelPhotos = [
  {
    id: 'h-trad-1',
    src: '/Photo/Traditional/traditional-1.jpg',
    aspect: 'landscape',
    titleMr: 'पारंपरिक साज आणि सोयरीक',
    titleEn: 'Traditional Grace & Union',
    tagMr: 'पारंपरिक साज',
    tagEn: 'Heritage',
  },
  {
    id: 'h-trad-3',
    src: '/Photo/Traditional/traditional-3.jpg',
    aspect: 'landscape',
    titleMr: 'हळुवार क्षण आणि जिव्हाळा',
    titleEn: 'Tender Moments of Love',
    tagMr: 'जिव्हाळा',
    tagEn: 'Soulmates',
  },
  {
    id: 'h-trad-10',
    src: '/Photo/Traditional/traditional-10.jpg',
    aspect: 'landscape',
    titleMr: 'हातात हात आणि मेहंदीची वेल',
    titleEn: 'Hands Entwined in Love',
    tagMr: 'ऋणानुबंध',
    tagEn: 'Eternal Bond',
  },
  {
    id: 'h-trad-12',
    src: '/Photo/Traditional/traditional-12.jpg',
    aspect: 'landscape',
    titleMr: 'नव्या आयुष्याची आनंदी वाटचाल',
    titleEn: 'Walking Together Towards Forever',
    tagMr: 'नवी सुरुवात',
    tagEn: 'New Journey',
  },
  {
    id: 'h-trad-17',
    src: '/Photo/Traditional/traditional-17.jpg',
    aspect: 'landscape',
    titleMr: 'एकमेकांच्या साथीने',
    titleEn: 'Side by Side Forever',
    tagMr: 'साथीदार',
    tagEn: 'Partners for Life',
  },
  {
    id: 'h-trad-22',
    src: '/Photo/Traditional/traditional-22.jpg',
    aspect: 'landscape',
    titleMr: 'प्रेमाची सोनेरी सांज',
    titleEn: 'Golden Moments of Togetherness',
    tagMr: 'सोनेरी क्षण',
    tagEn: 'Golden Hour',
  },
  {
    id: 'h-trad-13',
    src: '/Photo/Traditional/traditional-13.jpg',
    aspect: 'landscape',
    titleMr: 'उत्सवाचा आनंद आणि सोहळा',
    titleEn: 'Festive Joy & Celebration',
    tagMr: 'उत्साह',
    tagEn: 'Celebration',
  },
];

// Marathi Number Converter
const toMarathiNum = (num) => {
  const devanagariDigits = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];
  return String(num).padStart(2, '0').split('').map(d => devanagariDigits[parseInt(d)] || d).join('');
};

const REEL_AUDIO_SRC = encodeURI('/assets/Din Shagna Da Lyrical Video Phillauri Anushka Sharma, Diljit Dosanjh Jasleen Royal.mp3');
const REEL_AUDIO_START_SEC = 45;

const getReelMotionPreset = (index) => {
  const presets = [
    { initial: { scale: 1, x: '0%' }, animate: { scale: 1.07, x: '0%' } },
    { initial: { scale: 1.07, x: '0%' }, animate: { scale: 1, x: '0%' } },
    { initial: { scale: 1.06, x: '1.5%' }, animate: { scale: 1.06, x: '-1.5%' } },
    { initial: { scale: 1.06, x: '-1.5%' }, animate: { scale: 1.06, x: '1.5%' } },
  ];
  return presets[index % presets.length];
};

export const Gallery = memo(({ t, lang = 'mr', onReelPlay }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [lightboxSource, setLightboxSource] = useState('mosaic'); // 'mosaic' or 'carousel'
  const [viewMode, setViewMode] = useState('mosaic'); // 'mosaic' or 'carousel'
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isPlayingSlideshow, setIsPlayingSlideshow] = useState(false);
  const [isReelMuted, setIsReelMuted] = useState(false);
  const [reelAudioFailed, setReelAudioFailed] = useState(false);
  const [showAllPhotos, setShowAllPhotos] = useState(false);
  const [touchStart, setTouchStart] = useState(null);
  const [touchEnd, setTouchEnd] = useState(null);

  const lightboxPhotos = lightboxSource === 'carousel' ? horizontalReelPhotos : blendedPhotos;

  const thumbnailContainerRef = useRef(null);
  const reelAudioRef = useRef(null);

  const andText = t.common?.and || (lang === 'mr' ? 'आणि' : '&');
  const badgeText = t.gallery?.badge || (lang === 'mr' ? '॥ क्षणचित्रे ॥' : '॥ Precious Moments ॥');
  const mosaicBtnText = t.gallery?.mosaicBtn || (lang === 'mr' ? 'कलात्मक मोजॅक' : 'Editorial Lookbook');
  const reelBtnText = t.gallery?.reelBtn || (lang === 'mr' ? 'सिनेमॅटिक रील' : 'Cinematic Reel');
  const showMoreText = t.gallery?.showMore || (lang === 'mr' ? 'सर्व २९+ क्षणचित्रे पहा' : 'Explore All 29+ Moments');
  const showLessText = t.gallery?.showLess || (lang === 'mr' ? 'कमी क्षणचित्रे दाखवा' : 'Show Fewer Moments');
  const flowerText = t.common?.flowerBtn || t.gallery?.flowerBtn || (lang === 'mr' ? 'अक्षता 🌸' : 'Shower Petals 🌸');

  // Photos to display in grid (16 initially, all 29 on expand)
  const displayedPhotos = showAllPhotos ? blendedPhotos : blendedPhotos.slice(0, 16);

  // Auto-play slideshow for carousel (cycles through horizontal widescreen photos)
  useEffect(() => {
    let timer;
    if (isPlayingSlideshow && viewMode === 'carousel') {
      timer = setInterval(() => {
        setCarouselIndex((prev) => (prev + 1) % horizontalReelPhotos.length);
      }, 4000);
    }
    return () => clearInterval(timer);
  }, [isPlayingSlideshow, viewMode]);

  const ensureStartOffset = useCallback((audio) => {
    if (!audio || audio.readyState < 1) return;
    if (audio.currentTime < REEL_AUDIO_START_SEC) {
      const target = audio.duration && audio.duration > REEL_AUDIO_START_SEC ? REEL_AUDIO_START_SEC : 0;
      if (target > 0) {
        audio.currentTime = target;
      }
    }
  }, []);

  const playReelAudioFromOffset = useCallback((audio) => {
    if (!audio) return;
    onReelPlay?.();
    audio.volume = 0.6;
    audio.muted = false;
    ensureStartOffset(audio);
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => ensureStartOffset(audio))
        .catch((err) => console.warn('Reel audio play blocked:', err));
    }
  }, [onReelPlay, ensureStartOffset]);

  // Pause reel audio whenever slideshow stops or user leaves carousel mode
  useEffect(() => {
    const audio = reelAudioRef.current;
    if (!audio) return;
    audio.volume = 0.6;
    audio.muted = isReelMuted;

    if ((!isPlayingSlideshow || viewMode !== 'carousel' || isReelMuted) && !audio.paused) {
      audio.pause();
    }
  }, [isPlayingSlideshow, viewMode, isReelMuted]);

  const toggleReelSlideshow = useCallback((e) => {
    e?.stopPropagation();
    const next = !isPlayingSlideshow;
    setIsPlayingSlideshow(next);

    const audio = reelAudioRef.current;
    if (!audio || reelAudioFailed) return;

    if (next && !isReelMuted) {
      playReelAudioFromOffset(audio);
    } else if (!next && !audio.paused) {
      audio.pause();
    }
  }, [isPlayingSlideshow, isReelMuted, reelAudioFailed, playReelAudioFromOffset]);

  const toggleReelMute = useCallback((e) => {
    e?.stopPropagation();
    const nextMuted = !isReelMuted;
    setIsReelMuted(nextMuted);

    const audio = reelAudioRef.current;
    if (!audio) return;
    audio.muted = nextMuted;

    if (!nextMuted && isPlayingSlideshow && viewMode === 'carousel' && !reelAudioFailed) {
      playReelAudioFromOffset(audio);
    } else if (nextMuted && !audio.paused) {
      audio.pause();
    }
  }, [isReelMuted, isPlayingSlideshow, viewMode, reelAudioFailed, playReelAudioFromOffset]);

  // Center active thumbnail inside its own container only (never scroll the main page)
  useEffect(() => {
    if (viewMode === 'carousel' && thumbnailContainerRef.current) {
      const container = thumbnailContainerRef.current;
      const activeThumb = container.children[carouselIndex];
      if (!activeThumb) return;

      if (container.scrollWidth > container.clientWidth) {
        const targetLeft = activeThumb.offsetLeft - container.clientWidth / 2 + activeThumb.offsetWidth / 2;
        container.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      } else if (container.scrollHeight > container.clientHeight) {
        const targetTop = activeThumb.offsetTop - container.clientHeight / 2 + activeThumb.offsetHeight / 2;
        container.scrollTo({ top: Math.max(0, targetTop), behavior: 'smooth' });
      }
    }
  }, [carouselIndex, viewMode]);

  // Lock body scroll & enable keyboard navigation while Lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) => (prev + 1) % lightboxPhotos.length);
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) => (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [lightboxIndex, lightboxPhotos.length]);

  // Lightbox touch gestures for mobile
  const handleTouchStart = (e) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;

    if (isLeftSwipe) {
      setLightboxIndex((prev) => (prev + 1) % lightboxPhotos.length);
    }
    if (isRightSwipe) {
      setLightboxIndex((prev) => (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length);
    }
  };

  return (
    <section id="gallery" className="py-10 sm:py-14 bg-[#FAF6F0] border-t border-[#D4AF37]/30 relative overflow-hidden">
      <audio
        ref={reelAudioRef}
        src={REEL_AUDIO_SRC}
        preload="metadata"
        onLoadedMetadata={(e) => ensureStartOffset(e.currentTarget)}
        onCanPlay={(e) => {
          if (e.currentTarget.paused) {
            ensureStartOffset(e.currentTarget);
          }
        }}
        onEnded={(e) => {
          const audio = e.currentTarget;
          audio.currentTime = REEL_AUDIO_START_SEC;
          audio.play().catch(() => {});
        }}
        onError={() => setReelAudioFailed(true)}
      />

      <div className="max-w-6xl mx-auto px-3 sm:px-6 relative z-10">

        {/* Section Header */}
        <div className="text-center mb-6 sm:mb-9 reveal-on-scroll">
          <div className="inline-flex items-center gap-2 mb-2">
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
            <span className="text-[11px] sm:text-xs tracking-[0.3em] uppercase text-[#721B27] font-semibold font-calligraphy">
              {badgeText}
            </span>
            <span className="h-[1px] w-6 bg-[#D4AF37]" />
          </div>

          <h2 className="text-3xl sm:text-5xl font-calligraphy text-[#2B070C] mb-2 font-bold">
            {t.gallery.title}
          </h2>

          <p className="text-xs sm:text-sm text-[#7A6F66] font-medium max-w-md mx-auto font-body-calligraphy">
            {t.gallery.subtitle}
          </p>

          <div className="w-16 h-0.5 bg-[#D4AF37] mx-auto mt-3"></div>
        </div>

        {/* Modern Interactive View Selector (Lookbook Mosaic vs Cinematic Reel) */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-8 sm:mb-10">
          <button
            onClick={() => {
              setIsPlayingSlideshow(false);
              setViewMode('mosaic');
            }}
            className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${viewMode === 'mosaic'
              ? 'bg-[#4A0E17] text-[#F3E5AB] border border-[#D4AF37] shadow-[0_4px_16px_rgba(74,14,23,0.3)]'
              : 'bg-[#FFFDF9] text-[#4A3C37] border border-[#D4AF37]/40 hover:border-[#D4AF37]'
              }`}
          >
            <LayoutGrid className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{mosaicBtnText}</span>
          </button>

          <button
            onClick={() => {
              setViewMode('carousel');
              setIsPlayingSlideshow(true);
              if (!isReelMuted && !reelAudioFailed) {
                playReelAudioFromOffset(reelAudioRef.current);
              }
            }}
            className={`inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${viewMode === 'carousel'
              ? 'bg-[#4A0E17] text-[#F3E5AB] border border-[#D4AF37] shadow-[0_4px_16px_rgba(74,14,23,0.3)]'
              : 'bg-[#FFFDF9] text-[#4A3C37] border border-[#D4AF37]/40 hover:border-[#D4AF37]'
              }`}
          >
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#D4AF37]" />
            <span>{reelBtnText}</span>
          </button>
        </div>

        {/* VIEW MODE 1: EDITORIAL LOOKBOOK MASONRY (2-columns on mobile, 3-4 on desktop) */}
        {viewMode === 'mosaic' && (
          <div>
            <div className="columns-2 sm:columns-2 md:columns-3 xl:columns-4 gap-2.5 sm:gap-4">
              {displayedPhotos.map((photo, index) => (
                <div
                  key={photo.id}
                  onClick={() => {
                    setLightboxSource('mosaic');
                    setLightboxIndex(index);
                  }}
                  className="mb-2.5 sm:mb-4 break-inside-avoid rounded-xl sm:rounded-2xl overflow-hidden group shadow-[0_4px_16px_rgba(74,14,23,0.08)] relative cursor-pointer border border-[#D4AF37]/40 bg-[#FAF6F0] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(212,175,55,0.25)] hover:border-[#D4AF37]"
                >
                  <img
                    src={photo.src}
                    alt={lang === 'mr' ? photo.titleMr : photo.titleEn}
                    className="w-full h-auto object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] filter contrast-[101%]"
                    loading="lazy"
                    decoding="async"
                  />

                  {/* Elegant Floating Badge on Top Left */}
                  <div className="absolute top-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none hidden xs:block">
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[9px] font-semibold tracking-wider uppercase bg-[#2B070C]/85 backdrop-blur-md text-[#F3E5AB] shadow-sm border border-[#D4AF37]/50">
                      <Sparkles className="w-2.5 h-2.5 text-[#D4AF37]" />
                      {lang === 'mr' ? photo.tagMr : photo.tagEn}
                    </span>
                  </div>

                  {/* Frosted Glass Overlay with Title & Zoom */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#201815]/85 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-4">
                    <div className="flex items-end justify-between text-[#FFFDF9]">
                      <div>
                        <p className="font-calligraphy text-sm font-semibold tracking-wide drop-shadow-sm leading-snug">
                          {lang === 'mr' ? photo.titleMr : photo.titleEn}
                        </p>
                        <p className="text-[10px] text-[#EADFC9] tracking-widest uppercase mt-0.5 font-body-calligraphy">
                          {t.hero.bride} {andText} {t.hero.groom}
                        </p>
                      </div>
                      <div className="w-8 h-8 rounded-full bg-[#FFFDF9]/90 text-[#362C28] flex items-center justify-center shrink-0 ml-2 shadow-sm group-hover:scale-110 transition-transform">
                        <ZoomIn className="w-4 h-4 text-[#8C6D37]" />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Expand / Show All Button */}
            <div className="mt-8 sm:mt-12 text-center">
              <button
                onClick={() => setShowAllPhotos(!showAllPhotos)}
                className="inline-flex items-center gap-2 px-6 sm:px-8 py-3 rounded-full bg-[#FFFDF9] border border-[#D4AF37] text-xs sm:text-sm font-bold text-[#2B070C] shadow-sm hover:bg-[#4A0E17] hover:text-[#F3E5AB] hover:border-[#4A0E17] transition-all duration-300 cursor-pointer active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-[#D4AF37]" />
                <span>{showAllPhotos ? showLessText : showMoreText}</span>
              </button>
            </div>
          </div>
        )}

        {/* VIEW MODE 2: CINEMATIC SHOWCASE CAROUSEL (Single column on <lg, Stage + Playlist Split on lg+) */}
        {viewMode === 'carousel' && (
          <div className="max-w-4xl lg:max-w-6xl mx-auto lg:grid lg:grid-cols-12 lg:gap-6 lg:items-start">
            {/* Main Stage */}
            <div className="lg:col-span-8 relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-[0_12px_45px_rgba(74,14,23,0.25)] border-2 border-[#D4AF37]/60 bg-[#160205] aspect-[16/10] sm:aspect-[16/9] flex items-center justify-center group">

              {/* Effect 1 & 2: Silky Crossfade Transitions + Alternating Ken Burns Film Motion */}
              <AnimatePresence mode="sync" initial={false}>
                {(() => {
                  const currentPhoto = horizontalReelPhotos[carouselIndex];
                  const motionPreset = getReelMotionPreset(carouselIndex);
                  return (
                    <motion.img
                      key={currentPhoto.src}
                      src={currentPhoto.src}
                      alt={lang === 'mr' ? currentPhoto.titleMr : currentPhoto.titleEn}
                      initial={{ opacity: 0, ...motionPreset.initial }}
                      animate={{ opacity: 1, ...motionPreset.animate }}
                      exit={{ opacity: 0 }}
                      transition={{
                        opacity: { duration: 0.85, ease: 'easeInOut' },
                        scale: { duration: 4.4, ease: 'easeOut' },
                        x: { duration: 4.4, ease: 'easeOut' },
                      }}
                      className="absolute inset-0 w-full h-full object-cover filter contrast-[102%] will-change-transform"
                      decoding="async"
                    />
                  );
                })()}
              </AnimatePresence>

              {/* Navigation Arrows */}
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCarouselIndex((prev) => (prev - 1 + horizontalReelPhotos.length) % horizontalReelPhotos.length);
                }}
                className="absolute left-2 sm:left-5 top-[42%] sm:top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#2B070C]/80 backdrop-blur-md text-[#F3E5AB] border border-[#D4AF37]/60 hover:bg-[#4A0E17] hover:scale-105 shadow-md flex items-center justify-center transition-all cursor-pointer"
                aria-label="Previous image"
              >
                <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4AF37]" />
              </button>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setCarouselIndex((prev) => (prev + 1) % horizontalReelPhotos.length);
                }}
                className="absolute right-2 sm:right-5 top-[42%] sm:top-1/2 -translate-y-1/2 z-10 w-9 h-9 sm:w-12 sm:h-12 rounded-full bg-[#2B070C]/80 backdrop-blur-md text-[#F3E5AB] border border-[#D4AF37]/60 hover:bg-[#4A0E17] hover:scale-105 shadow-md flex items-center justify-center transition-all cursor-pointer"
                aria-label="Next image"
              >
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-[#D4AF37]" />
              </button>

              {/* Bottom Caption Gradient Banner */}
              <div className="absolute bottom-0 inset-x-0 z-10 bg-gradient-to-t from-[#140204]/95 via-[#140204]/60 to-transparent p-2.5 sm:p-6 text-white flex items-center justify-between gap-2">
                {/* Effect 4: Animated Caption Reveal */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={horizontalReelPhotos[carouselIndex].id}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.45, ease: [0.2, 0.8, 0.2, 1] }}
                    className="min-w-0 flex-1"
                  >
                    <h3 className="font-calligraphy text-sm sm:text-2xl font-bold text-[#FFFDF9] leading-tight truncate">
                      {lang === 'mr' ? horizontalReelPhotos[carouselIndex].titleMr : horizontalReelPhotos[carouselIndex].titleEn}
                    </h3>
                    <p className="text-[9.5px] sm:text-xs text-[#EADFC9] tracking-wider sm:tracking-widest uppercase mt-0.5 sm:mt-1 font-body-calligraphy truncate">
                      {t.hero.bride} {andText} {t.hero.groom} • {t.hero.eventTitle}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  {/* Reel Song Mute / Unmute */}
                  {!reelAudioFailed && (
                    <button
                      onClick={toggleReelMute}
                      className="p-2 sm:p-2.5 rounded-full bg-white/15 backdrop-blur-md hover:bg-white/30 text-white transition-all cursor-pointer"
                      title={isReelMuted ? (lang === 'mr' ? 'गाणे सुरू करा' : 'Unmute Din Shagna Da') : (lang === 'mr' ? 'आवाज बंद करा' : 'Mute Reel Music')}
                      aria-label={isReelMuted ? 'Unmute reel music' : 'Mute reel music'}
                    >
                      {isReelMuted ? <VolumeX className="w-4 h-4 text-[#EADFC9]/80" /> : <Volume2 className="w-4 h-4 text-[#D4AF37]" />}
                    </button>
                  )}

                  {/* Play / Pause Slideshow */}
                  <button
                    onClick={toggleReelSlideshow}
                    className="p-2 sm:p-2.5 rounded-full bg-white/15 backdrop-blur-md hover:bg-white/30 text-white transition-all cursor-pointer"
                    title={isPlayingSlideshow ? 'Pause' : 'Play Slideshow'}
                    aria-label={isPlayingSlideshow ? 'Pause slideshow' : 'Play slideshow'}
                  >
                    {isPlayingSlideshow ? <Pause className="w-4 h-4 text-[#D4AF37]" /> : <Play className="w-4 h-4" />}
                  </button>

                  {/* Fullscreen Zoom */}
                  <button
                    onClick={() => {
                      setLightboxSource('carousel');
                      setLightboxIndex(carouselIndex);
                    }}
                    className="p-2 sm:p-2.5 rounded-full bg-white/15 backdrop-blur-md hover:bg-white/30 text-white transition-all cursor-pointer"
                    title="Fullscreen"
                    aria-label="Fullscreen"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Widescreen Horizontal Thumbnail Ribbon Below (<lg) / Moments Playlist Sidebar (lg+) */}
            <div
              ref={thumbnailContainerRef}
              className="relative flex items-center gap-2.5 overflow-x-auto py-4 px-2 mt-3 scrollbar-none lg:col-span-4 lg:flex-col lg:items-stretch lg:mt-0 lg:p-3 lg:rounded-2xl lg:bg-[#F5EDE2] lg:border-2 lg:border-[#D4AF37]/50 lg:max-h-[430px] lg:overflow-y-auto lg:shadow-sm"
              style={{ scrollSnapType: 'x mandatory' }}
            >
              {horizontalReelPhotos.map((photo, index) => (
                <button
                  key={photo.id}
                  onClick={() => setCarouselIndex(index)}
                  className={`relative shrink-0 snap-center w-20 h-14 sm:w-28 sm:h-18 lg:w-full lg:h-auto lg:p-2 lg:flex lg:items-center lg:gap-3 lg:text-left rounded-xl overflow-hidden transition-all duration-300 cursor-pointer ${carouselIndex === index
                    ? 'ring-2 ring-[#D4AF37] ring-offset-2 ring-offset-[#FAF7F2] scale-105 lg:scale-100 lg:ring-offset-0 lg:bg-[#4A0E17] lg:text-[#F3E5AB] shadow-md'
                    : 'opacity-55 hover:opacity-90 hover:scale-100 lg:opacity-85 lg:bg-[#FFFDF9]/80 lg:hover:bg-[#FFFDF9] lg:border lg:border-[#D4AF37]/30'
                    }`}
                >
                  <img
                    src={photo.src}
                    alt={lang === 'mr' ? photo.titleMr : photo.titleEn}
                    className="w-full h-full lg:w-20 lg:h-14 lg:rounded-lg lg:shrink-0 object-cover"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="hidden lg:block min-w-0 flex-1">
                    <p className={`font-calligraphy text-xs font-bold truncate ${carouselIndex === index ? 'text-[#FFFDF9]' : 'text-[#2B070C]'}`}>
                      {lang === 'mr' ? photo.titleMr : photo.titleEn}
                    </p>
                    <p className={`text-[10px] mt-0.5 truncate ${carouselIndex === index ? 'text-[#D4AF37]' : 'text-[#7A6F66]'}`}>
                      {lang === 'mr' ? photo.tagMr : photo.tagEn}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* FULLSCREEN LIGHTBOX MODAL */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-[#16100E]/95 backdrop-blur-xl flex items-center justify-center p-2 sm:p-6"
          onClick={() => setLightboxIndex(null)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
        >
          {/* Top Control Bar */}
          <div className="absolute top-4 inset-x-4 sm:inset-x-8 flex justify-between items-center z-50 pointer-events-none">
            {/* Counter */}
            <div className="pointer-events-auto px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-xs sm:text-sm font-semibold text-[#EADFC9] shadow-sm font-serif">
              <span>
                {lang === 'mr'
                  ? `${toMarathiNum(lightboxIndex + 1)} / ${toMarathiNum(lightboxPhotos.length)}`
                  : `${String(lightboxIndex + 1).padStart(2, '0')} / ${String(lightboxPhotos.length).padStart(2, '0')}`}
              </span>
            </div>

            {/* Actions: Akshata & Close */}
            <div className="pointer-events-auto flex items-center gap-2">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  triggerAkshataShower();
                }}
                className="px-3.5 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[#EADFC9] border border-white/15 text-xs font-semibold flex items-center gap-1.5 transition-all cursor-pointer"
                title={flowerText}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
                <span className="hidden sm:inline">{flowerText}</span>
              </button>

              <button
                onClick={() => setLightboxIndex(null)}
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer"
                aria-label="Close Lightbox"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Previous Arrow Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev - 1 + lightboxPhotos.length) % lightboxPhotos.length);
            }}
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer z-50 backdrop-blur-md border border-white/15 shadow-lg active:scale-90"
            aria-label="Previous"
          >
            <ChevronLeft className="w-7 h-7 sm:w-8 sm:h-8 text-[#EADFC9]" />
          </button>

          {/* Next Arrow Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              setLightboxIndex((prev) => (prev + 1) % lightboxPhotos.length);
            }}
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 sm:w-14 sm:h-14 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer z-50 backdrop-blur-md border border-white/15 shadow-lg active:scale-90"
            aria-label="Next"
          >
            <ChevronRight className="w-7 h-7 sm:w-8 sm:h-8 text-[#EADFC9]" />
          </button>

          {/* Central Image Container */}
          <div
            className="w-full max-w-5xl max-h-[82vh] px-10 sm:px-16 pt-12 pb-2 relative flex flex-col items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              key={lightboxPhotos[lightboxIndex]?.src}
              src={lightboxPhotos[lightboxIndex]?.src}
              alt={lang === 'mr' ? lightboxPhotos[lightboxIndex]?.titleMr : lightboxPhotos[lightboxIndex]?.titleEn}
              className="max-w-full max-h-[62vh] sm:max-h-[72vh] object-contain rounded-2xl shadow-[0_20px_60px_rgba(0,0,0,0.5)] border border-white/15 select-none transition-opacity duration-300"
              decoding="async"
            />

            {/* Bottom Caption Pill */}
            <div className="mt-3 sm:mt-4 px-4 sm:px-6 py-2 rounded-2xl sm:rounded-full bg-white/10 backdrop-blur-md border border-white/15 text-center text-white max-w-lg shadow-sm">
              <p className="font-calligraphy text-sm sm:text-base font-semibold text-[#FFFDF9]">
                {lang === 'mr' ? lightboxPhotos[lightboxIndex]?.titleMr : lightboxPhotos[lightboxIndex]?.titleEn}
              </p>
              <p className="text-[10px] text-[#D4AF37] tracking-widest uppercase mt-0.5 font-body-calligraphy">
                {lang === 'mr' ? lightboxPhotos[lightboxIndex]?.tagMr : lightboxPhotos[lightboxIndex]?.tagEn} • {t.hero.bride} {andText} {t.hero.groom}
              </p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
});

