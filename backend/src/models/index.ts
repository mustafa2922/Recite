import Surah from './Surah';
import Ayah from './Ayah';
import Word from './Word';

// ============================================
// DEFINE RELATIONSHIPS
// ============================================

// 1. One Surah has many Ayahs
Surah.hasMany(Ayah, {
  foreignKey: 'surahId',
  as: 'ayahs',  // Alias for accessing: surah.ayahs
});

// 2. Each Ayah belongs to one Surah
Ayah.belongsTo(Surah, {
  foreignKey: 'surahId',
  as: 'surah',  // Alias: ayah.surah
});

// 3. One Ayah has many Words
Ayah.hasMany(Word, {
  foreignKey: 'ayahId',
  as: 'words',  // Alias: ayah.words
});

// 4. Each Word belongs to one Ayah
Word.belongsTo(Ayah, {
  foreignKey: 'ayahId',
  as: 'ayah',  // Alias: word.ayah
});


// ============================================
// EXPORT ALL MODELS
// ============================================
export { Surah, Ayah, Word };

export default { Surah, Ayah, Word };

// VISUAL:
/*
Surah (Al-Mulk)
  ├─ Ayah 1
  ├─ Ayah 2
  └─ Ayah 3
      ├─ Word 1
      ├─ Word 2
      └─ Word 3
*/