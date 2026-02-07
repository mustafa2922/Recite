import React from 'react';

interface VerseSeparatorProps {
  verseNumber: number;
}

const VerseSeparator: React.FC<VerseSeparatorProps> = ({ verseNumber }) => {
  return (
    <span 
      className="inline-flex items-center justify-center mx-2 relative"
      style={{ verticalAlign: 'middle' }}
    >
      <svg
        className="w-10 h-10"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Outer decorative star pattern */}
        <g className="text-mushaf-gold dark:text-mushaf-gold-dark" stroke="currentColor">
          {/* Main circle */}
          <circle
            cx="20"
            cy="20"
            r="16"
            strokeWidth="1.5"
            fill="none"
          />
          
          {/* Inner decorative circle */}
          <circle
            cx="20"
            cy="20"
            r="13"
            strokeWidth="0.8"
            fill="none"
            opacity="0.6"
          />
          
          {/* Small decorative dots at cardinal points */}
          <circle cx="20" cy="4" r="1.5" fill="currentColor" />
          <circle cx="36" cy="20" r="1.5" fill="currentColor" />
          <circle cx="20" cy="36" r="1.5" fill="currentColor" />
          <circle cx="4" cy="20" r="1.5" fill="currentColor" />
        </g>
      </svg>
      
      {/* Verse number centered */}
      <span 
        className="absolute text-mushaf-gold dark:text-mushaf-gold-dark font-semibold"
        style={{ 
          fontFamily: 'system-ui',
          fontSize: '0.875rem',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)'
        }}
      >
        {verseNumber}
      </span>
    </span>
  );
};

export default VerseSeparator;