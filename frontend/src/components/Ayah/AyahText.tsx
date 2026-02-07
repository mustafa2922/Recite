import React from 'react';
import type { Ayah } from '../../types/quran.types';
import WordElement from './WordElement';

interface AyahTextProps {
  ayah: Ayah;
  highlightedWordId: number | null;
  onWordClick: (wordId: number) => void;
}

const AyahText: React.FC<AyahTextProps> = ({ 
  ayah, 
  highlightedWordId, 
  onWordClick 
}) => {
  return (
    <div className="mb-8 mushaf-page p-6">
      {/* Ayah Number Badge */}
      <div className="flex justify-end mb-4">
        <div className="w-10 h-10 rounded-full bg-mushaf-gold dark:bg-mushaf-gold-dark 
                        flex items-center justify-center text-white font-bold">
          {ayah.ayahNumber}
        </div>
      </div>

      {/* Ayah Text (Word by Word) */}
      <div className="uthmanic-text text-gray-800 dark:text-gray-100 leading-loose">
        {ayah.words && ayah.words.length > 0 ? (
          // If words exist, render word-by-word
          ayah.words
            .sort((a, b) => a.wordPosition - b.wordPosition)
            .map((word) => (
              <WordElement
                key={word.id}
                word={word}
                isHighlighted={highlightedWordId === word.id}
                onClick={onWordClick}
              />
            ))
        ) : (
          // Fallback: render full text if words not available
          <p>{ayah.textUthmani}</p>
        )}
      </div>

      {/* Ayah Metadata */}
      <div className="mt-4 text-sm text-gray-500 dark:text-gray-400 text-left">
        {ayah.pageNumber && <span>Page {ayah.pageNumber}</span>}
        {ayah.juzNumber && <span className="ml-4">Juz {ayah.juzNumber}</span>}
      </div>
    </div>
  );
};

export default AyahText;