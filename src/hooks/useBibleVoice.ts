'use client';

import { useState, useEffect, useCallback } from 'react';

export function useBibleVoice() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentVerseIndex, setCurrentVerseIndex] = useState<number | null>(null);

  const stop = useCallback(() => {
    window.speechSynthesis.cancel();
    setIsPlaying(false);
    setCurrentVerseIndex(null);
  }, []);

  const pause = useCallback(() => {
    window.speechSynthesis.pause();
    setIsPlaying(false);
  }, []);

  const resume = useCallback(() => {
    window.speechSynthesis.resume();
    setIsPlaying(true);
  }, []);

  const speak = useCallback((verses: { number: number; text: string }[], lang: 'en' | 'te', startIndex: number = 0) => {
    stop();

    const utterance = new SpeechSynthesisUtterance();

    // Construct the text to read: "Verse 1: In the beginning..."
    const textToRead = verses
      .slice(startIndex)
      .map(v => `Verse ${v.number}: ${v.text}`)
      .join(' ');

    utterance.text = textToRead;
    utterance.lang = lang === 'en' ? 'en-US' : 'te-IN';
    utterance.rate = 0.9; // Slightly slower for clarity
    utterance.pitch = 1.0;

    utterance.onstart = () => {
      setIsPlaying(true);
      setCurrentVerseIndex(startIndex);
    };

    utterance.onend = () => {
      setIsPlaying(false);
      setCurrentVerseIndex(null);
    };

    utterance.onerror = (event) => {
      console.error('TTS Error:', event);
      setIsPlaying(false);
    };

    window.speechSynthesis.speak(utterance);
  }, [stop]);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  return {
    isPlaying,
    currentVerseIndex,
    speak,
    pause,
    resume,
    stop,
  };
}
