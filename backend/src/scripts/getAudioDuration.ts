import axios from 'axios';

// Available Reciters on EveryAyah.com
export const RECITERS = {
  ABDUL_BASIT: {
    id: 'abdul_basit',
    name: 'Abdul Basit Murattal',
    folder: 'Abdul_Basit_Murattal_192kbps',
  },
  MISHARY: {
    id: 'mishary',
    name: 'Mishary Rashid Alafasy',
    folder: 'Alafasy_128kbps',
  },
  HUSARY: {
    id: 'husary',
    name: 'Mahmoud Khalil Al-Husary',
    folder: 'Husary_128kbps',
  },
};

// Base URL for EveryAyah
const EVERYAYAH_BASE = 'https://everyayah.com/data';

export const getAyahAudioUrl = (
  surahNumber: number,
  ayahNumber: number,
  reciter = RECITERS.ABDUL_BASIT
): string => {
  // Format numbers with leading zeros (e.g., 67 → 067, 1 → 001)
  const surahPadded = surahNumber.toString().padStart(3, '0');
  const ayahPadded = ayahNumber.toString().padStart(3, '0');
  
  // Construct URL
  const url = `${EVERYAYAH_BASE}/${reciter.folder}/${surahPadded}${ayahPadded}.mp3`;
  
  return url;
};

// ============================================
// GET ACTUAL AUDIO DURATION FROM MP3 FILE
// ============================================

interface AudioDurationResult {
  url: string;
  duration: number;  // in seconds
  durationMs: number;  // in milliseconds
}

const getAudioDuration = async (
  surahNumber: number,
  ayahNumber: number
): Promise<AudioDurationResult> => {
  const url = getAyahAudioUrl(surahNumber, ayahNumber);
  
  console.log(`🎵 Fetching audio metadata for ${surahNumber}:${ayahNumber}...`);
  console.log(`📍 URL: ${url}`);
  
  try {
    // Fetch just the headers to get Content-Length
    const response = await axios.head(url);
    
    // For MP3s, we can estimate based on bitrate
    // But this is not accurate enough...
    
    console.log('⚠️  Note: For accurate timestamps, we need actual audio duration');
    console.log('💡 Recommendation: Use audio element in browser or ffprobe tool');
    
    return {
      url,
      duration: 0,
      durationMs: 0,
    };
  } catch (error) {
    console.error('❌ Error fetching audio:', error);
    throw error;
  }
};

// Test for first ayah
getAudioDuration(67, 1).then((result) => {
  console.log('Result:', result);
});