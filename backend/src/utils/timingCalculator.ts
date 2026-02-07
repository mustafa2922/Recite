// ============================================
// SMART TIMING CALCULATOR
// Estimates word timing based on characteristics
// ============================================

interface WordInfo {
  text: string;
  position: number;
}

interface WordTiming {
  position: number;
  startTime: number;
  endTime: number;
  duration: number;
}

// ============================================
// CALCULATE WORD DURATION BASED ON TEXT
// ============================================
export const calculateWordDuration = (text: string): number => {
  // Remove diacritics to count actual letters
  const cleanText = text
    .replace(/[\u064B-\u065F\u0670]/g, '')  // Remove Arabic diacritics
    .trim();

  const letterCount = cleanText.length;

  // Base timing rules (in milliseconds):
  // - Very short words (1-2 letters): 350-500ms
  // - Short words (3-4 letters): 500-700ms  
  // - Medium words (5-6 letters): 700-900ms
  // - Long words (7+ letters): 900-1200ms

  let baseDuration = 350;
  let perLetterDuration = 80;

  // Adjust based on word length
  if (letterCount <= 2) {
    baseDuration = 350;
    perLetterDuration = 75;
  } else if (letterCount <= 4) {
    baseDuration = 400;
    perLetterDuration = 80;
  } else if (letterCount <= 6) {
    baseDuration = 450;
    perLetterDuration = 85;
  } else {
    baseDuration = 500;
    perLetterDuration = 90;
  }

  const duration = baseDuration + (letterCount * perLetterDuration);

  // Add pause after word (natural speech rhythm)
  const pauseDuration = 50;

  return duration + pauseDuration;
};

// ============================================
// CALCULATE TIMINGS FOR ALL WORDS
// ============================================
export const calculateWordTimings = (words: WordInfo[]): WordTiming[] => {
  const timings: WordTiming[] = [];
  let currentTime = 0;

  for (const word of words) {
    const duration = calculateWordDuration(word.text);
    
    timings.push({
      position: word.position,
      startTime: currentTime,
      endTime: currentTime + duration,
      duration: duration,
    });

    currentTime += duration;
  }

  return timings;
};

// ============================================
// SCALE TIMINGS TO MATCH ACTUAL AUDIO DURATION
// (If we know the real audio duration)
// ============================================
export const scaleTimingsToAudioDuration = (
  timings: WordTiming[],
  actualDurationMs: number
): WordTiming[] => {
  if (timings.length === 0) return [];

  const estimatedTotal = timings[timings.length - 1].endTime;
  const scaleFactor = actualDurationMs / estimatedTotal;

  console.log(`📊 Scaling timings by factor: ${scaleFactor.toFixed(3)}`);
  console.log(`   Estimated: ${estimatedTotal}ms → Actual: ${actualDurationMs}ms`);

  return timings.map((timing) => ({
    position: timing.position,
    startTime: Math.round(timing.startTime * scaleFactor),
    endTime: Math.round(timing.endTime * scaleFactor),
    duration: Math.round(timing.duration * scaleFactor),
  }));
};

export default {
  calculateWordDuration,
  calculateWordTimings,
  scaleTimingsToAudioDuration,
};