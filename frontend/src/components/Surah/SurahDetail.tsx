import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Surah } from '../../types/quran.types';
import { getSurahByNumber } from '../../services/surahService';
import AyahText from '../Ayah/AyahText';
import MushafView from '../Ayah/MushafView';
import ViewToggle from '../UI/ViewToggle';
import LoadingSpinner from '../UI/LoadingSpinner';
import ErrorMessage from '../UI/ErrorMessage';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { useAudioStore } from '../../store/audioStore';

const SurahDetail: React.FC = () => {
  const { number } = useParams<{ number: string }>();
  const navigate = useNavigate();
  
  const [surah, setSurah] = useState<Surah | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'detailed' | 'mushaf'>('mushaf'); // Default to Mushaf view

  const highlightedWordId = useAudioStore((state) => state.highlightedWordId);
  const setHighlightedWordId = useAudioStore((state) => state.setHighlightedWordId);

  useEffect(() => {
    if (number) {
      fetchSurah(parseInt(number));
    }
  }, [number]);

  const fetchSurah = async (surahNumber: number) => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await getSurahByNumber(surahNumber);
      setSurah(data);
    } catch (err) {
      setError('Failed to load surah. Please try again.');
      console.error('Error fetching surah:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleWordClick = (wordId: number) => {
    setHighlightedWordId(wordId);
    console.log('Word clicked:', wordId);
  };

  const handleViewToggle = (mode: 'detailed' | 'mushaf') => {
    setViewMode(mode);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={() => fetchSurah(parseInt(number!))} />;
  if (!surah) return <ErrorMessage message="Surah not found" />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          {/* Navigation & View Toggle Row */}
          <div className="flex items-center justify-between mb-6">
            {/* Back Button */}
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-mushaf-gold dark:text-mushaf-gold-dark 
                         hover:text-mushaf-gold-dark transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Surahs</span>
            </button>

            {/* View Toggle */}
            <ViewToggle viewMode={viewMode} onToggle={handleViewToggle} />
          </div>

          {/* Surah Header */}
          <div className="mushaf-page p-8 text-center">
            <h1 className="arabic-text text-4xl text-gray-800 dark:text-gray-100 mb-3">
              {surah.nameArabic}
            </h1>
            <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-2">
              {surah.nameEnglish}
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-4">
              {surah.nameTransliteration}
            </p>
            
            <div className="flex items-center justify-center gap-4 text-sm text-gray-600 
                            dark:text-gray-400">
              <div className="flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                <span>{surah.totalAyahs} verses</span>
              </div>
              <span>•</span>
              <span className={`px-3 py-1 rounded-full text-xs font-medium
                ${surah.revelationType === 'Meccan' 
                  ? 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200' 
                  : 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200'
                }`}>
                {surah.revelationType}
              </span>
            </div>
          </div>
        </div>

        {/* Content - Toggle between views */}
        {viewMode === 'mushaf' ? (
          // MUSHAF VIEW - Combined text with verse separators
          <MushafView 
            ayahs={surah.ayahs || []} 
            surahNumber={surah.number}
          />
        ) : (
          // DETAILED VIEW - Word by word
          <div className="space-y-6">
            {surah.ayahs && surah.ayahs.length > 0 ? (
              surah.ayahs.map((ayah) => (
                <AyahText
                  key={ayah.id}
                  ayah={ayah}
                  highlightedWordId={highlightedWordId}
                  onWordClick={handleWordClick}
                />
              ))
            ) : (
              <p className="text-center text-gray-600 dark:text-gray-400">
                No verses available
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default SurahDetail;