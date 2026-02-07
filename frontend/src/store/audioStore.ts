import { create } from 'zustand';

// ============================================
// AUDIO STORE STATE
// ============================================
interface AudioStore {
  // Current state
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  highlightedWordId: number | null;
  
  // Actions (functions to update state)
  setIsPlaying: (playing: boolean) => void;
  setCurrentTime: (time: number) => void;
  setDuration: (duration: number) => void;
  setVolume: (volume: number) => void;
  setHighlightedWordId: (id: number | null) => void;
  reset: () => void;
}

// ============================================
// CREATE STORE
// ============================================
export const useAudioStore = create<AudioStore>((set) => ({
  // Initial state
  isPlaying: false,
  currentTime: 0,
  duration: 0,
  volume: 1,
  highlightedWordId: null,
  
  // Actions
  setIsPlaying: (playing) => set({ isPlaying: playing }),
  setCurrentTime: (time) => set({ currentTime: time }),
  setDuration: (duration) => set({ duration: duration }),
  setVolume: (volume) => set({ volume: volume }),
  setHighlightedWordId: (id) => set({ highlightedWordId: id }),
  
  reset: () => set({
    isPlaying: false,
    currentTime: 0,
    highlightedWordId: null,
  }),
}));