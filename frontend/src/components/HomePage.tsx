import React, { useState } from 'react';
import SurahList from './Surah/SurahList';
import JuzList from './Juz/JuzList';
import { BookOpen, Layers } from 'lucide-react';

const HomePage: React.FC = () => {
  const [browseMode, setBrowseMode] = useState<'surahs' | 'juz'>('surahs');

  return (
    <div>
      {/* Toggle Header */}
      <div className="sticky top-0 z-30 bg-white dark:bg-gray-800 border-b border-gray-200 
                      dark:border-gray-700 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-700 
                          rounded-lg p-1 max-w-md mx-auto">
            {/* Browse by Surahs */}
            <button
              onClick={() => setBrowseMode('surahs')}
              className={`
                flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-md 
                transition-all duration-200
                ${browseMode === 'surahs'
                  ? 'bg-white dark:bg-gray-800 text-mushaf-gold shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                }
              `}
            >
              <BookOpen className="w-5 h-5" />
              <span className="font-medium">By Surahs</span>
            </button>

            {/* Browse by Juz */}
            <button
              onClick={() => setBrowseMode('juz')}
              className={`
                flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-md 
                transition-all duration-200
                ${browseMode === 'juz'
                  ? 'bg-white dark:bg-gray-800 text-mushaf-gold shadow-md'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200'
                }
              `}
            >
              <Layers className="w-5 h-5" />
              <span className="font-medium">By Juz</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="view-transition-enter">
        {browseMode === 'surahs' ? <SurahList /> : <JuzList />}
      </div>
    </div>
  );
};

export default HomePage;