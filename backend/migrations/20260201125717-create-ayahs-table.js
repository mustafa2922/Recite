'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('ayahs', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      
      // ============================================
      // FOREIGN KEY - Links to surahs table
      // ============================================
      surah_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'surahs',  // Points to 'surahs' table
          key: 'id',        // Points to 'id' column in surahs
        },
        onUpdate: 'CASCADE',  // If surah ID changes, update here too
        onDelete: 'CASCADE',  // If surah deleted, delete its ayahs too
      },
      
      // Ayah number within surah (1, 2, 3...)
      ayah_number: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      
      // Arabic text (simplified)
      text_arabic: {
        type: Sequelize.TEXT,  // TEXT = unlimited length (unlike STRING)
        allowNull: false,
      },
      
      // Uthmani script (special Mushaf style)
      text_uthmani: {
        type: Sequelize.TEXT,
        allowNull: false,
      },
      
      // Optional: Page number in Mushaf
      page_number: {
        type: Sequelize.INTEGER,
        allowNull: true,  // Optional field
      },
      
      // Optional: Juz number (30 divisions)
      juz_number: {
        type: Sequelize.INTEGER,
        allowNull: true,
      },
      
      created_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      
      updated_at: {
        type: Sequelize.DATE,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // ============================================
    // COMPOSITE UNIQUE INDEX
    // ============================================
    // Ensures: No duplicate ayah numbers within same surah
    // Example: Surah 67 can have ayah 1, but not two ayah 1's
    await queryInterface.addIndex('ayahs', ['surah_id', 'ayah_number'], {
      unique: true,
      name: 'unique_ayah_per_surah',
    });

    // Speed up queries like "Get all ayahs of surah 67"
    await queryInterface.addIndex('ayahs', ['surah_id']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('ayahs');
  },
};