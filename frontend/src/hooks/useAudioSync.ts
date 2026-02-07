import { useEffect, useRef } from 'react';
import { useAudioStore } from '../store/audioStore';
import type { Word } from '../types/quran.types';

// ============================================
// CUSTOM HOOK: useAudioSync
// Syncs audio playback with word highlighting
// ============================================

interface UseAudioSyncProps {
  audioRef: React.RefObject<HTMLAudioElement>;
  words: Word[];
  isPlaying: boolean;
}

export const useAudioSync = ({ audioRef, words, isPlaying }: UseAudioSyncProps) => {
  // Get highlighting function from global store
  const setHighlightedWordId = useAudioStore((state) => state.setHighlightedWordId);
  
  // Store interval ID so we can clear it later
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // ============================================
  // CORE SYNC LOGIC
  // ============================================
  useEffect(() => {
    // Only run if audio is playing and we have words
    if (!isPlaying || !audioRef.current || words.length === 0) {
      // Clear any existing interval
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
      return;
    }

    console.log('🎵 Starting audio sync with', words.length, 'words');

    // ============================================
    // CHECK CURRENT WORD EVERY 50ms
    // ============================================
    intervalRef.current = setInterval(() => {
      if (!audioRef.current) return;

      // Get current playback time in milliseconds
      const currentTime = audioRef.current.currentTime * 1000;

      // Find the word that should be highlighted now
      const currentWord = words.find(
        (word) =>
          word.audioStartTime !== undefined &&
          word.audioEndTime !== undefined &&
          currentTime >= word.audioStartTime &&
          currentTime <= word.audioEndTime
      );

      if (currentWord) {
        // Highlight this word
        setHighlightedWordId(currentWord.id);
        
        // Debug: Show which word is highlighted
        console.log(
          `✨ Highlighting word ${currentWord.wordPosition}: ${currentWord.textUthmani} ` +
          `at ${currentTime.toFixed(0)}ms`
        );
      }
    }, 50); // Check every 50 milliseconds (20 times per second)

    // ============================================
    // CLEANUP: Stop checking when audio stops
    // ============================================
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
        console.log('🛑 Stopped audio sync');
      }
    };
  }, [isPlaying, audioRef, words, setHighlightedWordId]);

  // ============================================
  // HANDLE AUDIO END
  // ============================================
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => {
      // Clear highlight when audio finishes
      setHighlightedWordId(null);
      console.log('🏁 Audio ended, cleared highlight');
    };

    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('ended', handleEnded);
    };
  }, [audioRef, setHighlightedWordId]);
};