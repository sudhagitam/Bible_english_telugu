'use client';

import React from 'react';
import { Play, Pause, Square, Volume2 } from 'lucide-react';
import { useBibleVoice } from '@/hooks/useBibleVoice';

interface AudioPlayerProps {
  verses: { number: number; text: string }[];
  lang?: 'en' | 'te';
}
export default function AudioPlayer({ verses, lang = 'en' }: AudioPlayerProps) {
  const { isPlaying, pause, resume, stop, speak } = useBibleVoice();
  const handlePlay = () => {
    if (isPlaying) {
      pause();
    } else if (window.speechSynthesis.paused) {
      resume();
    } else {
      speak(verses, lang);
    }
  };
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-bible-primary text-white p-4 flex items-center justify-between shadow-lg border-t border-bible-accent">
      <div className="flex items-center gap-3">
        <Volume2 className="text-bible-accent" size={24} />
        <span className="text-sm font-medium">Bible Audio Player</span>
      </div>

      <div className="flex items-center gap-4">
        <button
          onClick={() => stop()}
          className="p-2 hover:bg-gray-700 rounded-full transition-colors"
          title="Stop"
        >
          <Square size={20} />
        </button>
        <button
          onClick={handlePlay}
          className="p-3 bg-bible-accent text-bible-primary rounded-full hover:bg-yellow-600 transition-colors"
          title={isPlaying ? "Pause" : "Play"}
        >
          {isPlaying ? <Pause size={24} /> : <Play size={24} />}
        </button>
      </div>
    </div>
  );
}
