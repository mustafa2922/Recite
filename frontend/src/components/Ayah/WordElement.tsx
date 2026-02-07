import React, { useState } from 'react';
import type { Word } from '../../types/quran.types';

interface WordElementProps {
  word: Word;
  isHighlighted: boolean;
  onClick: (wordId: number) => void;
}

const WordElement: React.FC<WordElementProps> = ({ 
  word, 
  isHighlighted, 
  onClick 
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  return (
    <span className="relative inline-block">
      <span
        id={`word-${word.id}`}
        onClick={() => onClick(word.id)}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className={`
          inline-block
          cursor-pointer
          px-1.5
          py-0.5
          mx-0.5
          transition-all
          duration-200
          rounded
          ${isHighlighted 
            ? 'bg-highlight text-white scale-110 word-highlight shadow-lg' 
            : 'hover:bg-gray-200 dark:hover:bg-gray-700'
          }
        `}
      >
        {word.textUthmani}
      </span>

      {/* Tooltip - Only show transliteration */}
      {showTooltip && word.transliteration && (
        <div className="absolute z-50 bottom-full left-1/2 transform -translate-x-1/2 
                        mb-2 px-3 py-2 bg-gray-900 dark:bg-gray-700 text-white text-sm 
                        rounded-lg shadow-lg whitespace-nowrap pointer-events-none">
          {/* Arrow */}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 
                          border-4 border-transparent border-t-gray-900 dark:border-t-gray-700">
          </div>
          
          <div className="font-medium">{word.transliteration}</div>
        </div>
      )}
    </span>
  );
};

export default WordElement;