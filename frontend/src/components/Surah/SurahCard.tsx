import React from 'react';
import type { Surah } from '../../types/quran.types';
import { BookOpen } from 'lucide-react';

interface SurahCardProps {
  surah: Surah;
  onClick: (surahNumber: number) => void;
}

const SurahCard: React.FC<SurahCardProps> = ({ surah, onClick }) => {
  return (
    <div
      onClick={() => onClick(surah.number)}
      className="mushaf-page p-6 cursor-pointer transition-all duration-300 
                 hover:shadow-lg hover:scale-105 group"
    >
      {/* Surah Number Badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="w-12 h-12 rounded-full bg-mushaf-gold dark:bg-mushaf-gold-dark 
                        flex items-center justify-center text-white font-bold text-lg">
          {surah.number}
        </div>
        
        <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
          <BookOpen className="w-4 h-4" />
          <span>{surah.totalAyahs} verses</span>
        </div>
      </div>

      {/* Arabic Name */}
      <h2 className="arabic-text text-3xl text-center mb-2 
                     text-gray-800 dark:text-gray-100">
        {surah.nameArabic}
      </h2>

      {/* English Name */}
      <h3 className="text-center text-xl font-semibold text-gray-700 
                     dark:text-gray-300 mb-1">
        {surah.nameEnglish}
      </h3>

      {/* Transliteration */}
      <p className="text-center text-sm text-gray-500 dark:text-gray-400 mb-3">
        {surah.nameTransliteration}
      </p>

      {/* Revelation Type */}
      <div className="flex justify-center">
        <span className={`px-3 py-1 rounded-full text-xs font-medium
          ${surah.revelationType === 'Meccan' 
            ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' 
            : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
          }`}>
          {surah.revelationType}
        </span>
      </div>
    </div>
  );
};

export default SurahCard;