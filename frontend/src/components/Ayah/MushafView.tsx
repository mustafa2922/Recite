import React from 'react';
import type { Ayah } from '../../types/quran.types';

interface MushafViewProps {
  ayahs: Ayah[];
  surahNumber: number;
}

const MushafView: React.FC<MushafViewProps> = ({ ayahs, surahNumber }) => {
  // ============================================
  // BISMILLAH LOGIC
  // ============================================
  // Surah 1 (Al-Fatiha): Bismillah is verse 1, don't show separately
  // Surah 9 (At-Tawbah): No Bismillah
  // All others: Show Bismillah at top
  const showBismillah = surahNumber !== 1 && surahNumber !== 9;

  // ============================================
  // VERSE NUMBER IN ARABIC CIRCLE
  // ============================================
  const getArabicNumber = (num: number): string => {
    const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num
      .toString()
      .split('')
      .map((digit) => arabicNumerals[parseInt(digit)])
      .join('');
  };

  return (
    <div className="mushaf-page p-8 md:p-12 lg:p-16">
      {/* Bismillah */}
      {showBismillah && (
        <div className="text-center mb-10">
          <p className="text-3xl md:text-4xl text-gray-700 dark:text-gray-200"
             style={{ fontFamily: 'Scheherazade New, Amiri, Traditional Arabic, serif' }}>
            بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
          </p>
        </div>
      )}

      {/* Main Quran Text Container */}
      <div 
        className="relative"
        style={{
          fontFamily: 'Scheherazade New, Amiri, Traditional Arabic, serif',
          fontSize: '1.75rem',
          lineHeight: '2.5',
          textAlign: 'justify',
          direction: 'rtl',
          color: 'inherit',
        }}
      >
        {/* Render all ayahs as continuous text */}
        {ayahs.map((ayah, index) => (
          <React.Fragment key={ayah.id}>
            {/* Ayah text (remove extra spaces) */}
            <span className="inline">
              {ayah.textUthmani.trim()}
            </span>

            {/* Verse number separator */}
            {' '}
            <span 
              className="verse-marker inline-flex items-center justify-center relative mx-1"
              style={{ 
                verticalAlign: 'middle',
                display: 'inline-flex',
                width: '2em',
                height: '2em',
              }}
            >
              {/* Decorative circle SVG */}
              <svg
                className="absolute"
                style={{ width: '100%', height: '100%' }}
                viewBox="0 0 100 100"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Outer circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="45"
                  className="text-mushaf-gold dark:text-mushaf-gold-dark"
                  stroke="currentColor"
                  strokeWidth="3"
                  fill="none"
                />
                
                {/* Inner decorative circle */}
                <circle
                  cx="50"
                  cy="50"
                  r="38"
                  className="text-mushaf-gold dark:text-mushaf-gold-dark"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  fill="none"
                  opacity="0.5"
                />

                {/* Four small decorative dots */}
                <circle cx="50" cy="8" r="3" className="text-mushaf-gold dark:text-mushaf-gold-dark" fill="currentColor" />
                <circle cx="92" cy="50" r="3" className="text-mushaf-gold dark:text-mushaf-gold-dark" fill="currentColor" />
                <circle cx="50" cy="92" r="3" className="text-mushaf-gold dark:text-mushaf-gold-dark" fill="currentColor" />
                <circle cx="8" cy="50" r="3" className="text-mushaf-gold dark:text-mushaf-gold-dark" fill="currentColor" />
              </svg>

              {/* Arabic verse number */}
              <span 
                className="relative z-10 text-mushaf-gold dark:text-mushaf-gold-dark font-bold"
                style={{ 
                  fontSize: '0.65em',
                  fontFamily: 'system-ui, sans-serif',
                }}
              >
                {getArabicNumber(ayah.ayahNumber)}
              </span>
            </span>
            {' '}
          </React.Fragment>
        ))}
      </div>

      {/* Page/Juz Information */}
      {ayahs.length > 0 && (
        <div className="mt-10 pt-6 border-t border-mushaf-gold/20 dark:border-mushaf-gold-dark/20 
                        text-center text-sm text-gray-500 dark:text-gray-400">
          {ayahs[0].pageNumber && <span>Page {ayahs[0].pageNumber}</span>}
          {ayahs[0].juzNumber && (
            <>
              {ayahs[0].pageNumber && <span className="mx-2">•</span>}
              <span>Juz {ayahs[0].juzNumber}</span>
            </>
          )}
        </div>
      )}
    </div>
  );
};

export default MushafView;