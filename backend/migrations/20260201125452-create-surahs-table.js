'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  // ============================================
  // UP = Run this when applying migration
  // ============================================
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('surahs', {
      // Primary key (auto-incrementing ID)
      id: {
        type: Sequelize.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
      },
      
      // Surah number (1-114, must be unique)
      number: {
        type: Sequelize.INTEGER,
        unique: true,
        allowNull: false,
      },
      
      // Arabic name (e.g., "الملك")
      name_arabic: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      
      // English name (e.g., "The Sovereignty")
      name_english: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      
      // Transliteration (e.g., "Al-Mulk")
      name_transliteration: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },
      
      // Where revealed: Mecca or Medina
      revelation_type: {
        type: Sequelize.ENUM('Meccan', 'Medinan'),
        allowNull: false,
      },
      
      // Number of verses
      total_ayahs: {
        type: Sequelize.INTEGER,
        allowNull: false,
      },
      
      // Automatically track when created
      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
      
      // Automatically track when updated
      updated_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },
    });

    // Add index for faster queries by surah number
    // WHY? Common query: "Get surah number 67"
    await queryInterface.addIndex('surahs', ['number']);
  },

  // ============================================
  // DOWN = Run this when rolling back migration
  // ============================================
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('surahs');
  },
};