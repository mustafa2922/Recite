import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Ayah } from '../../types/quran.types';
import { getJuzAyahs } from '../../services/juzService';
import AyahText from '../Ayah/AyahText';
import MushafView from '../Ayah/MushafView';
import ViewToggle from '../UI/ViewToggle';
import LoadingSpinner from '../UI/LoadingSpinner';
import ErrorMessage from '../UI/ErrorMessage';
import { ArrowLeft, BookOpen } from 'lucide-react';
import { useAudioStore } from '../../store/audioStore';

const JuzDetail: React.FC = () => {
  const { number } = useParams<{ number: string }>();
  const navigate = useNavigate();
  
  const [ayahs, setAyahs] = useState<Ayah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'detailed' | 'mushaf'>('mushaf');

  const highlightedWordId = useAudioStore((state) => state.highlightedWordId);
  const setHighlightedWordId = useAudioStore((state) => state.setHighlightedWordId);

  useEffect(() => {
    if (number) {
      fetchJuz(parseInt(number));
    }
  }, [number]);

  const fetchJuz = async (juzNumber: number) => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await getJuzAyahs(juzNumber);
      setAyahs(data);
    } catch (err) {
      setError('Failed to load juz. Please try again.');
      console.error('Error fetching juz:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleWordClick = (wordId: number) => {
    setHighlightedWordId(wordId);
  };

  const handleViewToggle = (mode: 'detailed' | 'mushaf') => {
    setViewMode(mode);
  };

  // Get unique surahs in this juz
  const getSurahsInJuz = () => {
    const uniqueSurahs = new Map();
    ayahs.forEach((ayah: any) => {
      if (ayah.surah && !uniqueSurahs.has(ayah.surah.number)) {
        uniqueSurahs.set(ayah.surah.number, ayah.surah);
      }
    });
    return Array.from(uniqueSurahs.values());
  };

  const getArabicNumber = (num: number): string => {
    const arabicNumerals = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
    return num
      .toString()
      .split('')
      .map((digit) => arabicNumerals[parseInt(digit)])
      .join('');
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={() => fetchJuz(parseInt(number!))} />;
  if (ayahs.length === 0) return <ErrorMessage message="No verses found for this Juz" />;

  const surahsInJuz = getSurahsInJuz();

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          {/* Navigation & View Toggle */}
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigate('/')}
              className="flex items-center gap-2 text-mushaf-gold dark:text-mushaf-gold-dark 
                         hover:text-mushaf-gold-dark transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Home</span>
            </button>

            <ViewToggle viewMode={viewMode} onToggle={handleViewToggle} />
          </div>

          {/* Juz Header */}
          <div className="mushaf-page p-8 text-center">
            <h1 className="arabic-text text-4xl text-gray-800 dark:text-gray-100 mb-3">
              الجزء {getArabicNumber(parseInt(number!))}
            </h1>
            <h2 className="text-2xl font-semibold text-gray-700 dark:text-gray-300 mb-4">
              Juz {number}
            </h2>
            
            <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-gray-600 
                            dark:text-gray-400">
              <div className="flex items-center gap-1">
                <BookOpen className="w-4 h-4" />
                <span>{ayahs.length} verses</span>
              </div>
              <span>•</span>
              <div>
                <span className="font-medium">Contains: </span>
                {surahsInJuz.map((surah: any, index: number) => (
                  <React.Fragment key={surah.number}>
                    <button
                      onClick={() => navigate(`/surah/${surah.number}`)}
                      className="text-mushaf-gold hover:text-mushaf-gold-dark transition-colors"
                    >
                      {surah.nameEnglish}
                    </button>
                    {index < surahsInJuz.length - 1 && ', '}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        {viewMode === 'mushaf' ? (
          <div className="view-transition-enter">
            <MushafView 
              ayahs={ayahs} 
              surahNumber={0} // No bismillah for juz view
            />
          </div>
        ) : (
          <div className="space-y-6 view-transition-enter">
            {ayahs.map((ayah) => (
              <div key={ayah.id}>
                {/* Show surah header when surah changes */}
                {ayahs.indexOf(ayah) === 0 || 
                 (ayahs[ayahs.indexOf(ayah) - 1] as any).surahId !== (ayah as any).surahId ? (
                  <div className="mb-4 p-4 bg-mushaf-gold/10 dark:bg-mushaf-gold-dark/10 
                                  rounded-lg border-l-4 border-mushaf-gold dark:border-mushaf-gold-dark">
                    <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
                      {(ayah as any).surah?.nameEnglish} ({(ayah as any).surah?.nameArabic})
                    </h3>
                  </div>
                ) : null}
                
                <AyahText
                  ayah={ayah}
                  highlightedWordId={highlightedWordId}
                  onWordClick={handleWordClick}
                />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default JuzDetail;