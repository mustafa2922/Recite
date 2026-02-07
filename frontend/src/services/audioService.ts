// ============================================
// AUDIO SERVICE - Manage Audio URLs
// ============================================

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

// ============================================
// GET AUDIO URL FOR SPECIFIC AYAH
// ============================================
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
// EXAMPLE USAGE:
// getAyahAudioUrl(67, 1) 
// Returns: "https://everyayah.com/data/Abdul_Basit_Murattal_192kbps/067001.mp3"
// ============================================

export default {
  RECITERS,
  getAyahAudioUrl,
};