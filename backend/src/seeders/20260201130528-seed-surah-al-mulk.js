'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    // ============================================
    // Insert Surah Al-Mulk (Chapter 67)
    // ============================================
    const surah = await queryInterface.bulkInsert(
      'surahs',
      [
        {
          number: 67,
          name_arabic: 'الملك',
          name_english: 'The Sovereignty',
          name_transliteration: 'Al-Mulk',
          revelation_type: 'Meccan',
          total_ayahs: 30,
          created_at: new Date(),
          updated_at: new Date(),
        },
      ],
      { returning: true }  // Return inserted row (to get ID)
    );

    console.log('✅ Surah Al-Mulk seeded successfully');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('surahs', { number: 67 }, {});
  },
};