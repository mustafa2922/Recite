import React, { useRef, useEffect, useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import { getAyahAudioUrl } from '../../services/audioService';
import { useAudioStore } from '../../store/audioStore';
import { useAudioSync } from '../../hooks/useAudioSync';  // Import our magic hook
import type { Word } from '../../types/quran.types';

interface AudioPlayerProps {
  surahNumber: number;
  ayahNumber: number;
  words: Word[];  // Add words prop
}

const AudioPlayer: React.FC<AudioPlayerProps> = ({ 
  surahNumber, 
  ayahNumber,
  words  // Receive words from parent
}) => {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [audioUrl, setAudioUrl] = useState<string>('');
  const [duration, setDuration] = useState<number>(0);
  const [currentTime, setCurrentTime] = useState<number>(0);

  const { isPlaying, setIsPlaying } = useAudioStore();

  // ============================================
  // ✨ MAGIC: Enable word-by-word sync
  // ============================================
  useAudioSync({
    audioRef,
    words,
    isPlaying,
  });

  // Initialize audio URL
  useEffect(() => {
    const url = getAyahAudioUrl(surahNumber, ayahNumber);
    setAudioUrl(url);
    console.log('🎵 Audio URL:', url);
  }, [surahNumber, ayahNumber]);

  const handlePlayPause = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current.play();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleLoadedMetadata = () => {
      setDuration(audio.duration);
      console.log('🎵 Audio duration:', audio.duration);
    };

    const handleTimeUpdate = () => {
      setCurrentTime(audio.currentTime);
    };

    const handleEnded = () => {
      setIsPlaying(false);
      setCurrentTime(0);
      audio.currentTime = 0;
    };

    audio.addEventListener('loadedmetadata', handleLoadedMetadata);
    audio.addEventListener('timeupdate', handleTimeUpdate);
    audio.addEventListener('ended', handleEnded);

    return () => {
      audio.removeEventListener('loadedmetadata', handleLoadedMetadata);
      audio.removeEventListener('timeupdate', handleTimeUpdate);
      audio.removeEventListener('ended', handleEnded);
    };
  }, [setIsPlaying]);

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!audioRef.current) return;

    const seekBar = e.currentTarget;
    const clickX = e.clientX - seekBar.getBoundingClientRect().left;
    const width = seekBar.offsetWidth;
    const percentage = clickX / width;
    const newTime = percentage * duration;

    audioRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (seconds: number): string => {
    if (isNaN(seconds)) return '00:00';
    
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-800 
                    border-t-2 border-mushaf-gold dark:border-mushaf-gold-dark 
                    shadow-2xl z-40">
      <audio ref={audioRef} src={audioUrl} preload="metadata" />

      <div className="max-w-4xl mx-auto px-6 py-4">
        <div className="text-center mb-3">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Surah {surahNumber}, Ayah {ayahNumber}
          </p>
        </div>

        <div 
          onClick={handleSeek}
          className="w-full h-2 bg-gray-300 dark:bg-gray-600 rounded-full 
                     cursor-pointer mb-3 relative overflow-hidden group"
        >
          <div 
            className="h-full bg-mushaf-gold dark:bg-mushaf-gold-dark 
                       transition-all duration-100"
            style={{ width: `${progress}%` }}
          />
          
          <div className="absolute inset-0 bg-mushaf-gold opacity-0 
                          group-hover:opacity-20 transition-opacity" />
        </div>

        <div className="flex items-center justify-between">
          <span className="text-sm text-gray-600 dark:text-gray-400 w-16">
            {formatTime(currentTime)}
          </span>

          <button
            onClick={handlePlayPause}
            className="w-12 h-12 rounded-full bg-mushaf-gold dark:bg-mushaf-gold-dark 
                       text-white flex items-center justify-center
                       hover:bg-mushaf-gold-dark dark:hover:bg-mushaf-gold
                       transition-all duration-200 shadow-lg hover:shadow-xl
                       transform hover:scale-105"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6" fill="currentColor" />
            ) : (
              <Play className="w-6 h-6 ml-0.5" fill="currentColor" />
            )}
          </button>

          <span className="text-sm text-gray-600 dark:text-gray-400 w-16 text-right">
            {formatTime(duration)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AudioPlayer;