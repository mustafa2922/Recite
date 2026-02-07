import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllJuz } from '../../services/juzService';
import JuzCard from './JuzCard';
import LoadingSpinner from '../UI/LoadingSpinner';
import ErrorMessage from '../UI/ErrorMessage';

interface JuzMetadata {
  juzNumber: number;
  totalAyahs: number;
}

const JuzList: React.FC = () => {
  const [juzList, setJuzList] = useState<JuzMetadata[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  
  const navigate = useNavigate();

  useEffect(() => {
    fetchJuzList();
  }, []);

  const fetchJuzList = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const data = await getAllJuz();
      setJuzList(data);
    } catch (err) {
      setError('Failed to load juz list. Please check your connection.');
      console.error('Error fetching juz list:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleJuzClick = (juzNumber: number) => {
    navigate(`/juz/${juzNumber}`);
  };

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} onRetry={fetchJuzList} />;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 px-4">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-4xl font-bold text-center text-gray-800 dark:text-gray-100 mb-2">
          أجزاء القرآن
        </h1>
        <p className="text-center text-gray-600 dark:text-gray-400">
          The Holy Quran - 30 Juz
        </p>
      </div>

      {/* Juz Grid */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 
                      gap-6">
        {juzList.map((juz) => (
          <JuzCard 
            key={juz.juzNumber} 
            juzNumber={juz.juzNumber}
            totalAyahs={juz.totalAyahs}
            onClick={handleJuzClick} 
          />
        ))}
      </div>
    </div>
  );
};

export default JuzList;