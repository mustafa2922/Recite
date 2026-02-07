'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // ============================================
    // Get Surah Al-Mulk ID (we need it for foreign key)
    // ============================================
    const [surah] = await queryInterface.sequelize.query(
      `SELECT id FROM surahs WHERE number = 67;`
    );
    
    if (!surah || surah.length === 0) {
      throw new Error('Surah Al-Mulk not found. Run surah seeder first!');
    }
    
    const surahId = surah[0].id;

    // ============================================
    // Insert First 2 Ayahs of Al-Mulk
    // ============================================
    await queryInterface.bulkInsert('ayahs', [
      {
        surah_id: surahId,
        ayah_number: 1,
        text_arabic: 'تَبَارَكَ الَّذِي بِيَدِهِ الْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ',
        text_uthmani: 'تَبَٰرَكَ ٱلَّذِى بِيَدِهِ ٱلْمُلْكُ وَهُوَ عَلَىٰ كُلِّ شَىْءٍۢ قَدِيرٌ',
        page_number: 562,
        juz_number: 29,
        created_at: new Date(),
        updated_at: new Date(),
      },
      {
        surah_id: surahId,
        ayah_number: 2,
        text_arabic: 'الَّذِي خَلَقَ الْمَوْتَ وَالْحَيَاةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ الْعَزِيزُ الْغَفُورُ',
        text_uthmani: 'ٱلَّذِى خَلَقَ ٱلْمَوْتَ وَٱلْحَيَوٰةَ لِيَبْلُوَكُمْ أَيُّكُمْ أَحْسَنُ عَمَلًا ۚ وَهُوَ ٱلْعَزِيزُ ٱلْغَفُورُ',
        page_number: 562,
        juz_number: 29,
        created_at: new Date(),
        updated_at: new Date(),
      },
    ]);

    console.log('✅ First 2 ayahs of Al-Mulk seeded');
  },

  async down(queryInterface, Sequelize) {
    const [surah] = await queryInterface.sequelize.query(
      `SELECT id FROM surahs WHERE number = 67;`
    );
    
    if (surah && surah.length > 0) {
      await queryInterface.bulkDelete('ayahs', { surah_id: surah[0].id }, {});
    }
  },
};