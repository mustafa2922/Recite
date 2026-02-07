import React from 'react';
import { BookOpen } from 'lucide-react';

interface JuzCardProps {
  juzNumber: number;
  totalAyahs?: number;
  onClick: (juzNumber: number) => void;
}

const JuzCard: React.FC<JuzCardProps> = ({ juzNumber, totalAyahs, onClick }) => {
  // Arabic names for Juz (optional)
  const getJuzName = (num: number): string => {
    return `Juz ${num}`;
  };

  const getArabicJuzNumber = (num: number): string => {
    const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num
      .toString()
      .split('')
      .map((digit) => arabicNumerals[parseInt(digit)])
      .join('');
  };

  return (
    <div
      onClick={() => onClick(juzNumber)}
      className="mushaf-page p-6 cursor-pointer transition-all duration-300 
                 hover:shadow-lg hover:scale-105 group"
    >
      {/* Juz Number Badge */}
      <div className="flex items-center justify-between mb-4">
        <div className="w-14 h-14 rounded-full bg-gradient-to-br from-mushaf-gold to-mushaf-gold-dark
                        flex items-center justify-center text-white font-bold text-xl shadow-md">
          {juzNumber}
        </div>
        
        {totalAyahs && (
          <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
            <BookOpen className="w-4 h-4" />
            <span>{totalAyahs} verses</span>
          </div>
        )}
      </div>

      {/* Arabic Juz Number */}
      <h2 className="arabic-text text-4xl text-center mb-2 text-gray-800 dark:text-gray-100">
        الجزء {getArabicJuzNumber(juzNumber)}
      </h2>

      {/* English Name */}
      <h3 className="text-center text-xl font-semibold text-gray-700 dark:text-gray-300">
        {getJuzName(juzNumber)}
      </h3>

      {/* Decorative element */}
      <div className="mt-4 flex justify-center">
        <div className="w-20 h-1 bg-gradient-to-r from-transparent via-mushaf-gold to-transparent 
                        opacity-50 group-hover:opacity-100 transition-opacity" />
      </div>
    </div>
  );
};

export default JuzCard;