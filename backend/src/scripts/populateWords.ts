// import sequelize from '../config/database';
// import { Surah, Ayah, Word } from '../models';
// import { fetchWordsForAyah } from '../services/quranDataService';
// import { calculateWordTimings } from '../utils/timingCalculator';

// const populateWordsForAyah = async (surahNumber: number, ayahNumber: number) => {
//   try {
//     console.log(`\n📖 Fetching words for Surah ${surahNumber}, Ayah ${ayahNumber}...`);

//     // Get ayah from database
//     const ayah = await Ayah.findOne({
//       include: [
//         {
//           model: Surah,
//           as: 'surah',
//           where: { number: surahNumber },
//         },
//       ],
//       where: { ayahNumber },
//     });

//     if (!ayah) {
//       throw new Error(`Ayah ${ayahNumber} of Surah ${surahNumber} not found`);
//     }

//     // Fetch word data from Quran.com API
//     const apiResponse = await fetchWordsForAyah(surahNumber, ayahNumber);
//     const verseData = apiResponse.verse || apiResponse.verses?.[0];
    
//     if (!verseData) {
//       throw new Error('No verse data in API response');
//     }
    
//     const wordsData = verseData.words || [];

//     // ============================================
//     // FILTER OUT VERSE NUMBER MARKERS
//     // ============================================
//     const actualWords = wordsData.filter((word) => {
//       const isVerseMarker = 
//         word.text_uthmani?.includes('۝') ||          // Contains marker symbol
//         word.text_uthmani?.match(/^[٠-٩]+$/) ||      // Only Arabic numerals
//         word.text_uthmani?.match(/^\d+$/) ||         // Only Western numerals
//         word.char_type_name === 'end';               // Marked as "end"
      
//       return !isVerseMarker;
//     });

//     const markerCount = wordsData.length - actualWords.length;
//     console.log(`✅ Found ${actualWords.length} actual words (filtered ${markerCount} markers)`);

//     // ============================================
//     // CALCULATE SMART TIMINGS
//     // ============================================
//     const wordInfos = actualWords.map((word, index) => ({
//       text: word.text_uthmani || '',
//       position: index + 1,
//     }));

//     const timings = calculateWordTimings(wordInfos);

//     const totalDuration = timings[timings.length - 1]?.endTime || 0;
//     console.log(`⏱️  Estimated total duration: ${totalDuration}ms (${(totalDuration/1000).toFixed(1)}s)`);

//     // ============================================
//     // INSERT WORDS INTO DATABASE
//     // ============================================
//     for (let i = 0; i < actualWords.length; i++) {
//       const wordData = actualWords[i];
//       const timing = timings[i];

//       await Word.create({
//         ayahId: ayah.id,
//         wordPosition: timing.position,
//         textArabic: wordData.text_imlaei || wordData.text_uthmani,
//         textUthmani: wordData.text_uthmani,
//         transliteration: wordData.transliteration?.text || undefined,
//         translationEn: undefined,
//         audioStartTime: timing.startTime,
//         audioEndTime: timing.endTime,
//       });

//       console.log(
//         `  ✓ Word ${timing.position}: ${wordData.text_uthmani.padEnd(12)} ` +
//           `(${(wordData.transliteration?.text || 'N/A').padEnd(12)}) ` +
//           `[${String(timing.startTime).padStart(5)}ms - ${String(timing.endTime).padStart(5)}ms] ` +
//           `(${String(timing.duration).padStart(4)}ms)`
//       );
//     }

//     console.log(`✅ Successfully populated ${actualWords.length} words\n`);
    
//   } catch (error) {
//     console.error('❌ Error populating words:', error);
//     throw error;
//   }
// };

// const populateAlMulkWords = async () => {
//   try {
//     await sequelize.authenticate();
//     console.log('🔗 Database connected\n');

//     const surah = await Surah.findOne({ where: { number: 67 } });
//     if (!surah) {
//       throw new Error('Surah Al-Mulk not found. Run seeders first!');
//     }

//     const ayahs = await Ayah.findAll({
//       where: { surahId: surah.id },
//       order: [['ayahNumber', 'ASC']],
//     });

//     console.log(`📚 Processing ${ayahs.length} ayahs from Surah Al-Mulk\n`);
//     console.log('─'.repeat(80));

//     for (const ayah of ayahs) {
//       await populateWordsForAyah(67, ayah.ayahNumber);
//       console.log('─'.repeat(80));
      
//       // Be nice to API
//       await new Promise((resolve) => setTimeout(resolve, 1000));
//     }

//     console.log('\n🎉 All words populated successfully!');
//     console.log('💡 Tip: Timings are estimated. Sync should be close but may need fine-tuning.\n');
    
//   } catch (error) {
//     console.error('❌ Fatal error:', error);
//   } finally {
//     await sequelize.close();
//   }
// };

// populateAlMulkWords();