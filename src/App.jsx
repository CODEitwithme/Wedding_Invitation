import React, { useState, useRef, useEffect, useCallback } from 'react';
import { weddingData } from './data/weddingData';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Countdown } from './components/Countdown';
import { Story } from './components/Story';
import { Events } from './components/Events';
import { LunchInvitation } from './components/LunchInvitation';
import { Venue } from './components/Venue';
import { Gallery } from './components/Gallery';
import { Footer } from './components/Footer';
import { BottomNav } from './components/BottomNav';
import { RoyalEnvelope } from './components/RoyalEnvelope';
import { AmbientPetals } from './components/AmbientPetals';
import { useScrollReveal } from './utils/useScrollReveal';

export function App() {
  const [lang, setLang] = useState('mr'); // Marathi by default
  const t = weddingData[lang] || weddingData.mr;

  // Initialize smooth scroll reveal on component mount
  useScrollReveal();

  // Dynamically update document title and lang attribute when language changes
  useEffect(() => {
    document.documentElement.lang = lang;
    if (t?.meta?.title) {
      document.title = t.meta.title;
    }
  }, [lang, t]);

  // Background Audio Controller (Shehnai & Sitar)
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);
  const audioUrl = "https://cdn.pixabay.com/download/audio/2022/05/16/audio_c89d2d09bb.mp3?filename=indian-flute-and-sitar-111718.mp3";

  const toggleMusic = useCallback(() => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.warn("Audio play blocked:", err));
    }
  }, [isPlaying]);

  const handleEnvelopeOpen = useCallback(() => {
    if (!isPlaying && audioRef.current) {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => console.warn("Audio play blocked:", err));
    }
  }, [isPlaying]);

  const pauseBgMusic = useCallback(() => {
    if (audioRef.current && !audioRef.current.paused) {
      audioRef.current.pause();
      setIsPlaying(false);
    }
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.45;
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#FAF6F0] text-[#2B070C] selection:bg-[#D4AF37]/30 selection:text-[#2B070C] overflow-x-hidden">
      <audio
        ref={audioRef}
        src={audioUrl}
        loop
        preload="auto"
        onError={() => setIsPlaying(false)}
      />

      {/* 1. Royal Wax Seal Envelope Entrance Overlay */}
      <RoyalEnvelope
        t={t}
        lang={lang}
        onOpen={handleEnvelopeOpen}
      />

      {/* 2. Ambient Falling Akshata & Petals (Pure CSS 60FPS) */}
      <AmbientPetals />

      {/* Royal Navigation Header (Top) */}
      <Header
        lang={lang}
        setLang={setLang}
        t={t}
        isPlaying={isPlaying}
        toggleMusic={toggleMusic}
      />

      {/* Grand Mobile-First Hero Section */}
      <Hero t={t} lang={lang} />

      {/* Royal Countdown Timer */}
      <Countdown t={t} />

      {/* ऋणानुबंध & Royal Lagna Patrika Card */}
      <Story t={t} />

      {/* Ceremonies Timeline (समारंभ) */}
      <Events t={t} lang={lang} />

      {/* Minimal Lunch Time Invitation */}
      <LunchInvitation t={t} lang={lang} />

      {/* Venue & Family Contacts (कार्यस्थळ व संपर्क) */}
      <Venue t={t} lang={lang} />

      {/* Mobile Photo Gallery (क्षणचित्रे) */}
      <Gallery t={t} lang={lang} onReelPlay={pauseBgMusic} />

      {/* Royal Footer */}
      <Footer t={t} lang={lang} />

      {/* Mobile-First Fixed Bottom Navigation Bar */}
      <BottomNav t={t} lang={lang} />
    </div>
  );
}

export default App;
