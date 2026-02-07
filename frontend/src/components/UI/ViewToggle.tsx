import React from 'react';
import { LayoutGrid, BookOpen } from 'lucide-react';

interface ViewToggleProps {
  viewMode: 'detailed' | 'mushaf';
  onToggle: (mode: 'detailed' | 'mushaf') => void;
}

const ViewToggle: React.FC<ViewToggleProps> = ({ viewMode, onToggle }) => {
  return (
    <div className="flex items-center gap-2 bg-gray-200 dark:bg-gray-700 rounded-lg p-1">
      {/* Detailed View Button */}
      <button
        onClick={() => onToggle('detailed')}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200
          ${viewMode === 'detailed'
            ? 'bg-white dark:bg-gray-800 text-mushaf-gold shadow-md'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
          }
        `}
      >
        <LayoutGrid className="w-4 h-4" />
        <span className="text-sm font-medium">Word by Word</span>
      </button>

      {/* Mushaf View Button */}
      <button
        onClick={() => onToggle('mushaf')}
        className={`
          flex items-center gap-2 px-4 py-2 rounded-md transition-all duration-200
          ${viewMode === 'mushaf'
            ? 'bg-white dark:bg-gray-800 text-mushaf-gold shadow-md'
            : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
          }
        `}
      >
        <BookOpen className="w-4 h-4" />
        <span className="text-sm font-medium">Mushaf View</span>
      </button>
    </div>
  );
};

export default ViewToggle;