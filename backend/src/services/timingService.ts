import axios from 'axios';

// ============================================
// EVERYAYAH TIMING SERVICE
// ============================================

const TIMING_BASE_URL = 'https://everyayah.com/data/timings';

interface WordTiming {
  wordPosition: number;
  startTime: number;  // milliseconds
  endTime: number;    // milliseconds
}

// ============================================
// FETCH TIMING DATA FOR RECITER
// ============================================
export const fetchTimingData = async (reciter = 'Abdul_Basit_Murattal_192kbps') => {
  const url = `${TIMING_BASE_URL}/${reciter}_timings.txt`;
  
  try {
    console.log(`📥 Downloading timing data from ${url}...`);
    const response = await axios.get(url);
    return response.data;
  } catch (error) {
    console.error('❌ Error fetching timing data:', error);
    throw error;
  }
};

// ============================================
// PARSE TIMING FOR SPECIFIC AYAH
// ============================================
export const parseAyahTiming = (
  timingData: string,
  surahNumber: number,
  ayahNumber: number
): WordTiming[] => {
  // Find line for this ayah
  const lines = timingData.split('\n');
  const ayahKey = `${surahNumber.toString().padStart(3, '0')}${ayahNumber.toString().padStart(3, '0')}`;
  
  const line = lines.find((l) => l.startsWith(ayahKey + ':'));
  
  if (!line) {
    console.log(`⚠️  No timing data found for ${ayahKey}`);
    return [];
  }

  // Parse timing data
  const timingPart = line.split(':')[1];
  const endTimes = timingPart.split(',').map((t) => parseInt(t.trim()));

  // Convert end times to start/end pairs
  const timings: WordTiming[] = [];
  let previousEnd = 0;

  for (let i = 0; i < endTimes.length; i++) {
    const endTime = endTimes[i];
    
    timings.push({
      wordPosition: i + 1,
      startTime: previousEnd,
      endTime: endTime,
    });

    previousEnd = endTime;
  }

  return timings;
};

export default {
  fetchTimingData,
  parseAyahTiming,
};
