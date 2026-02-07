'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('words', {
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      
      // Links to ayahs table
      ayah_id: {
        type: Sequelize.INTEGER,
        allowNull: false,
        references: {
          model: 'ayahs',
          key: 'id',
        },
        onDelete: 'CASCADE',
      },
      
      // Position of word in ayah (1st word, 2nd word, etc.)
      word_position: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      
      // Arabic text of the word
      text_arabic: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      
      // Uthmani script version
      text_uthmani: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      
      // How to pronounce (e.g., "Bismillah")
      transliteration: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },
      
      // English meaning
      translation_en: {
        type: Sequelize.TEXT,
        allowNull: true,
      },
      
      // ============================================
      // AUDIO TIMING (Crucial for word sync!)
      // ============================================
      
      // When word starts in audio (milliseconds)
      // Example: 1500 = word starts at 1.5 seconds
      audio_start_time: {
        type: Sequelize.DECIMAL(10, 3),  // 10 digits, 3 after decimal
        allowNull: true,
      },
      
      // When word ends in audio (milliseconds)
      // Example: 2300 = word ends at 2.3 seconds
      audio_end_time: {
        type: Sequelize.DECIMAL(10, 3),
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

    // Ensure no duplicate word positions in same ayah
    await queryInterface.addIndex('words', ['ayah_id', 'word_position'], {
      unique: true,
      name: 'unique_word_per_ayah',
    });

    // Speed up queries
    await queryInterface.addIndex('words', ['ayah_id']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('words');
  },
};