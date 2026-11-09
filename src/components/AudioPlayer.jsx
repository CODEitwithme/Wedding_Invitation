import React, { useState, useEffect, useRef } from 'react';
import { Volume2, Music } from 'lucide-react';

export const AudioPlayer = ({ t }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const audioUrl = "https://cdn.pixabay.com/download/audio/2022/05/16/audio_c89d2d09bb.mp3?filename=indian-flute-and-sitar-111718.mp3";

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play()
        .then(() => setIsPlaying(true))
        .catch((err) => {
          console.warn("Audio play blocked by browser policy:", err);
        });
    }
  };

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.4;
    }
  }, []);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
      <audio ref={audioRef} src={audioUrl} loop preload="auto" />
      
      <button
        onClick={togglePlay}
        className="group relative flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#FFFDF9]/95 hover:bg-[#FFF] border border-[#C5A059] shadow-[0_6px_25px_rgba(160,110,95,0.2)] backdrop-blur-md transition-all duration-300 text-[#7A4E0B] text-xs md:text-sm font-bold hover:scale-105 active:scale-95"
        title={isPlaying ? t?.musicTogglePause || 'Pause' : t?.musicTogglePlay || 'Play'}
      >
        <span className="relative flex h-3 w-3">
          {isPlaying && (
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#C5A059] opacity-75"></span>
          )}
          <span className="relative inline-flex rounded-full h-3 w-3 bg-[#A67C1E]"></span>
        </span>

        {isPlaying ? (
          <>
            <Volume2 className="w-4 h-4 text-[#7A4E0B]" />
            <span className="hidden sm:inline">{t?.musicTogglePause || 'Pause'}</span>
            <div className="flex items-end gap-[2px] h-3 ml-1">
              <span className="w-0.5 bg-[#7A4E0B] h-full animate-[bounce_1s_infinite_100ms]"></span>
              <span className="w-0.5 bg-[#7A4E0B] h-2/3 animate-[bounce_1s_infinite_300ms]"></span>
              <span className="w-0.5 bg-[#7A4E0B] h-5/6 animate-[bounce_1s_infinite_200ms]"></span>
            </div>
          </>
        ) : (
          <>
            <Music className="w-4 h-4 text-[#A67C1E]" />
            <span className="hidden sm:inline">{t?.musicTogglePlay || 'Play'}</span>
          </>
        )}
      </button>
    </div>
  );
};

