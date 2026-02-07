import sequelize from '../config/database';
import { Surah, Ayah, Word } from '../models';
import { 
  fetchAllChapters, 
  fetchAllChapterVerses 
} from '../services/quranDataService';
import { calculateWordTimings } from '../utils/timingCalculator';

// ============================================
// CONFIGURATION
// ============================================
const CONFIG = {
  POPULATE_ALL: true,    // Set true for all 114 surahs
  TEST_LIMIT: 1,          // Test with first 3 surahs
  SURAH_DELAY: 2000,      // 2 seconds between surahs
  AYAH_DELAY: 100,        // 100ms between ayahs
};

// ============================================
// STATISTICS TRACKING
// ============================================
interface Stats {
  totalSurahs: number;
  totalAyahs: number;
  totalWords: number;
  startTime: number;
  errors: string[];
}

const stats: Stats = {
  totalSurahs: 0,
  totalAyahs: 0,
  totalWords: 0,
  startTime: Date.now(),
  errors: [],
};

// ============================================
// HELPER: CONVERT REVELATION PLACE
// ============================================
const getRevelationType = (revelationPlace: string): 'Meccan' | 'Medinan' => {
  // API returns "makkah" or "madinah" (lowercase)
  return revelationPlace.toLowerCase() === 'makkah' ? 'Meccan' : 'Medinan';
};

// ============================================
// HELPER: FILTER VERSE MARKERS
// ============================================
const filterVerseMarkers = (words: any[]): any[] => {
  return words.filter((word) => {
    const isMarker =
      word.char_type_name === 'end' ||
      word.text_uthmani?.includes('۝') ||
      word.text_uthmani?.match(/^[٠-٩]+$/) ||
      word.text_uthmani?.match(/^\d+$/);
    
    return !isMarker;
  });
};

// ============================================
// STEP 1: POPULATE SURAH
// ============================================
const populateSurah = async (chapterInfo: any): Promise<number> => {
  try {
    console.log(`\n${'='.repeat(80)}`);
    console.log(`📖 SURAH ${chapterInfo.id}: ${chapterInfo.name_arabic}`);
    console.log(`${'='.repeat(80)}`);

    // Check if surah already exists
    const existingSurah = await Surah.findOne({
      where: { number: chapterInfo.id },  // Use 'id' field as chapter number
    });

    let surahId: number;

    if (existingSurah) {
      console.log(`⚠️  Surah already exists in database (ID: ${existingSurah.id})`);
      console.log(`   Skipping surah creation, will only add missing verses...`);
      surahId = existingSurah.id;
    } else {
      // Create new surah
      const surah = await Surah.create({
        number: chapterInfo.id,                              // Chapter number
        nameArabic: chapterInfo.name_arabic,                 // Arabic name
        nameEnglish: chapterInfo.translated_name.name,       // English name
        nameTransliteration: chapterInfo.name_simple,        // Simple name
        revelationType: getRevelationType(chapterInfo.revelation_place),
        totalAyahs: chapterInfo.verses_count,                // Total verses
      });

      surahId = surah.id;
      stats.totalSurahs++;
      
      console.log(`✅ Created Surah: ${chapterInfo.name_simple}`);
      console.log(`   Arabic: ${chapterInfo.name_arabic}`);
      console.log(`   English: ${chapterInfo.translated_name.name}`);
      console.log(`   Type: ${getRevelationType(chapterInfo.revelation_place)}`);
      console.log(`   Verses: ${chapterInfo.verses_count}`);
    }

    return surahId;
  } catch (error) {
    const errorMsg = `Error creating surah ${chapterInfo.id}: ${error}`;
    console.error(`❌ ${errorMsg}`);
    stats.errors.push(errorMsg);
    throw error;
  }
};

// ============================================
// STEP 2: POPULATE AYAH WITH WORDS
// ============================================
const populateAyah = async (
  surahId: number,
  surahNumber: number,
  verseData: any
): Promise<void> => {
  try {
    // Check if ayah already exists
    const existingAyah = await Ayah.findOne({
      where: { 
        surahId: surahId,
        ayahNumber: verseData.verse_number 
      },
    });

    if (existingAyah) {
      console.log(`   ⏭️  Ayah ${verseData.verse_number} already exists, skipping...`);
      return;
    }

    // Filter out verse markers first to construct ayah text
    const wordsData = filterVerseMarkers(verseData.words || []);

    // Construct ayah text from words since API doesn't provide it directly
    const textUthmani = wordsData.map((word: any) => word.text_uthmani || '').join(' ');
    const textArabic = wordsData.map((word: any) => word.text_imlaei || word.text_uthmani || '').join(' ');

    // Create ayah
    const ayah = await Ayah.create({
      surahId: surahId,
      ayahNumber: verseData.verse_number,
      textArabic: textArabic,
      textUthmani: textUthmani,
      pageNumber: verseData.page_number || null,
      juzNumber: verseData.juz_number || null,
    });

    stats.totalAyahs++;
    
    if (wordsData.length === 0) {
      console.log(`   ⚠️  Ayah ${verseData.verse_number}: No words found`);
      return;
    }

    // Calculate timings
    const wordInfos = wordsData.map((word: any, index: number) => ({
      text: word.text_uthmani || '',
      position: index + 1,
    }));

    const timings = calculateWordTimings(wordInfos);

    // Create words
    for (let i = 0; i < wordsData.length; i++) {
      const wordData = wordsData[i];
      const timing = timings[i];

      await Word.create({
        ayahId: ayah.id,
        wordPosition: timing.position,
        textArabic: wordData.text_imlaei || wordData.text_uthmani,
        textUthmani: wordData.text_uthmani,
        transliteration: wordData.transliteration?.text || undefined,
        translationEn: undefined,
        audioStartTime: timing.startTime,
        audioEndTime: timing.endTime,
      });

      stats.totalWords++;
    }

    const totalDuration = timings[timings.length - 1]?.endTime || 0;
    
    console.log(
      `   ✅ Ayah ${String(verseData.verse_number).padStart(3)}: ` +
      `${String(wordsData.length).padStart(2)} words, ` +
      `${String(totalDuration).padStart(5)}ms` +
      `${verseData.juz_number ? `, Juz ${verseData.juz_number}` : ''}`
    );

    // Small delay between ayahs
    if (CONFIG.AYAH_DELAY > 0) {
      await new Promise((resolve) => setTimeout(resolve, CONFIG.AYAH_DELAY));
    }

  } catch (error) {
    const errorMsg = `Error creating ayah ${surahNumber}:${verseData.verse_number}: ${error}`;
    console.error(`   ❌ ${errorMsg}`);
    stats.errors.push(errorMsg);
  }
};

// ============================================
// STEP 3: POPULATE COMPLETE SURAH
// ============================================
const populateCompleteSurah = async (chapterInfo: any): Promise<void> => {
  try {
    // Create surah record
    const surahId = await populateSurah(chapterInfo);

    // Fetch all verses for this surah
    console.log(`\n📥 Fetching verses...`);
    const verses = await fetchAllChapterVerses(chapterInfo.id);  // Use 'id' as chapter number

    console.log(`\n📝 Populating ${verses.length} ayahs...\n`);

    // Populate each ayah
    for (const verseData of verses) {
      await populateAyah(surahId, chapterInfo.id, verseData);
    }

    console.log(`\n✅ Completed Surah ${chapterInfo.id}`);
    console.log(`   Total ayahs: ${verses.length}`);

  } catch (error) {
    console.error(`❌ Error populating surah ${chapterInfo.id}:`, error);
    stats.errors.push(`Surah ${chapterInfo.id}: ${error}`);
  }
};

// ============================================
// MAIN: POPULATE ALL QURAN
// ============================================
const populateAllQuran = async () => {
  try {
    console.log('\n');
    console.log('╔════════════════════════════════════════════════════════════════╗');
    console.log('║        🕌 QURAN DATABASE POPULATION SCRIPT 🕌                 ║');
    console.log('╚════════════════════════════════════════════════════════════════╝');
    console.log('\n');

    // Connect to database
    await sequelize.authenticate();
    console.log('✅ Database connected\n');

    // Fetch all chapters metadata
    console.log('📚 Fetching all surahs metadata from Quran.com API...\n');
    const chapters = await fetchAllChapters();

    // Determine how many to process
    const chaptersToProcess = CONFIG.POPULATE_ALL 
      ? chapters 
      : chapters.slice(0, CONFIG.TEST_LIMIT);

    console.log(`\n${'='.repeat(80)}`);
    console.log(`🎯 PLAN: Populating ${chaptersToProcess.length} surahs`);
    console.log(`${'='.repeat(80)}`);
    
    if (!CONFIG.POPULATE_ALL) {
      console.log(`⚠️  TEST MODE: Only processing first ${CONFIG.TEST_LIMIT} surahs`);
      console.log(`   To populate all 114 surahs, set POPULATE_ALL = true\n`);
    }

    // Process each surah
    for (let i = 0; i < chaptersToProcess.length; i++) {
      const chapterInfo = chaptersToProcess[i];
      
      console.log(`\n📊 Progress: ${i + 1}/${chaptersToProcess.length} surahs`);
      
      await populateCompleteSurah(chapterInfo);

      // Delay between surahs
      if (i < chaptersToProcess.length - 1 && CONFIG.SURAH_DELAY > 0) {
        console.log(`\n⏳ Waiting ${CONFIG.SURAH_DELAY}ms before next surah...`);
        await new Promise((resolve) => setTimeout(resolve, CONFIG.SURAH_DELAY));
      }
    }

    // ============================================
    // FINAL STATISTICS
    // ============================================
    const endTime = Date.now();
    const durationSeconds = ((endTime - stats.startTime) / 1000).toFixed(1);
    const durationMinutes = (parseFloat(durationSeconds) / 60).toFixed(1);

    console.log('\n');
    console.log('╔════════════════════════════════════════════════════════════════╗');
    console.log('║                    🎉 COMPLETION REPORT 🎉                    ║');
    console.log('╚════════════════════════════════════════════════════════════════╝');
    console.log('\n');
    console.log(`📊 STATISTICS:`);
    console.log(`   ✅ Surahs created:  ${stats.totalSurahs}`);
    console.log(`   ✅ Ayahs created:   ${stats.totalAyahs}`);
    console.log(`   ✅ Words created:   ${stats.totalWords}`);
    console.log(`   ⏱️  Duration:        ${durationSeconds}s (${durationMinutes} minutes)`);
    console.log(`   📈 Speed:           ${(stats.totalWords / parseFloat(durationSeconds)).toFixed(0)} words/sec`);
    
    if (stats.errors.length > 0) {
      console.log(`\n⚠️  ERRORS (${stats.errors.length}):`);
      stats.errors.slice(0, 10).forEach((error, i) => {
        console.log(`   ${i + 1}. ${error}`);
      });
      if (stats.errors.length > 10) {
        console.log(`   ... and ${stats.errors.length - 10} more errors`);
      }
    }

    console.log('\n🎉 Population complete!\n');

  } catch (error) {
    console.error('\n❌ FATAL ERROR:', error);
    process.exit(1);
  } finally {
    await sequelize.close();
    console.log('🔌 Database connection closed\n');
  }
};

// RUN SCRIPT
populateAllQuran();