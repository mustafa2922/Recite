import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Surah } from '../../types/quran.types';
import { getAllSurahs } from '../../services/surahService';
import SurahCard from './SurahCard';
import LoadingSpinner from '../UI/LoadingSpinner';
import ErrorMessage from '../UI/ErrorMessage';

const SurahList: React.FC = () => {
  // ============================================
  // STATE MANAGEMENT
  // ============================================
  const [surahs, setSurahs] = useState<Surah[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();

  // ============================================
  // FETCH SURAHS ON COMPONENT MOUNT
  // ============================================
  useEffect(() => {
    fetchSurahs();
  }, []); // Empty array = run once when component loads

  const fetchSurahs = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await getAllSurahs();
      setSurahs(data);
    } catch (err) {
      setError('Failed to load surahs. Please check your connection.');
      console.error('Error fetching surahs:', err);
    } finally {
      setLoading(false);
    }
  };

  // ============================================
  // HANDLE SURAH CLICK
  // ============================================
  const handleSurahClick = (surahNumber: number) => {
    navigate(`/surah/${surahNumber}`);
  };

  // ============================================
  // CONDITIONAL RENDERING
  // ============================================
  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={fetchSurahs} />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 dark:text-gray-100 mb-2">
          القرآن الكريم
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400">
          The Holy Quran - {surahs.length} Surahs
        </p>
      </div>

      {/* Surah Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 
                      gap-6">
        {surahs.map((surah) => (
          <SurahCard 
            key={surah.id} 
            surah={surah} 
            onClick={handleSurahClick} 
          />
        ))}
      </div>
    </div>
  );
};

export default SurahList;