// ============================================
// SURAH TYPES
// ============================================
export interface Surah {
  id: number;
  number: number;
  nameArabic: string;
  nameEnglish: string;
  nameTransliteration: string;
  revelationType: 'Meccan' | 'Medinan';
  totalAyahs: number;
  ayahs?: Ayah[];  // Optional: included when fetching full surah
}

// ============================================
// AYAH TYPES
// ============================================
export interface Ayah {
  id: number;
  surahId: number;
  ayahNumber: number;
  textArabic: string;
  textUthmani: string;
  pageNumber?: number;
  juzNumber?: number;
  words?: Word[];  // Optional: included when fetching with words
}

// ============================================
// WORD TYPES (Critical for audio sync)
// ============================================
export interface Word {
  id: number;
  ayahId: number;
  wordPosition: number;
  textArabic: string;
  textUthmani: string;
  transliteration?: string;
  translationEn?: string;
  audioStartTime?: number;  // Milliseconds
  audioEndTime?: number;    // Milliseconds
}

// ============================================
// AUDIO PLAYER STATE
// ============================================
export interface AudioState {
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  volume: number;
  highlightedWordId: number | null;
  isLoading: boolean;
}

// ============================================
// API RESPONSE TYPES
// ============================================
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  count?: number;
  error?: string;
}