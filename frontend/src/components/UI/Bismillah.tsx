import React from 'react';

const Bismillah: React.FC = () => {
  return (
    <div className="bismillah-container text-center mb-10">
      <svg
        className="bismillah-ornament mx-auto mb-4"
        width="100"
        height="20"
        viewBox="0 0 100 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Decorative line before Bismillah */}
        <line
          x1="0"
          y1="10"
          x2="100"
          y2="10"
          stroke="currentColor"
          strokeWidth="1"
          className="text-mushaf-gold dark:text-mushaf-gold-dark opacity-50"
        />
        <circle
          cx="50"
          cy="10"
          r="4"
          fill="currentColor"
          className="text-mushaf-gold dark:text-mushaf-gold-dark"
        />
      </svg>

      <p
        className="bismillah-text text-gray-700 dark:text-gray-200"
        style={{
          fontFamily: 'Scheherazade New, Amiri, Traditional Arabic, serif',
          fontSize: '2rem',
          lineHeight: '1.8',
          letterSpacing: '0.05em',
        }}
      >
        بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ
      </p>

      <svg
        className="bismillah-ornament mx-auto mt-4"
        width="100"
        height="20"
        viewBox="0 0 100 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Decorative line after Bismillah */}
        <line
          x1="0"
          y1="10"
          x2="100"
          y2="10"
          stroke="currentColor"
          strokeWidth="1"
          className="text-mushaf-gold dark:text-mushaf-gold-dark opacity-50"
        />
        <circle
          cx="50"
          cy="10"
          r="4"
          fill="currentColor"
          className="text-mushaf-gold dark:text-mushaf-gold-dark"
        />
      </svg>
    </div>
  );
};

export default Bismillah;