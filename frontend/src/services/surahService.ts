import api from './api';
import type { Surah, ApiResponse } from '../types/quran.types';

// ============================================
// FETCH ALL SURAHS
// ============================================
export const getAllSurahs = async (): Promise<Surah[]> => {
  try {
    const response = await api.get<ApiResponse<Surah[]>>('/surahs');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching surahs:', error);
    throw error;
  }
};

// ============================================
// FETCH SINGLE SURAH WITH AYAHS & WORDS
// ============================================
export const getSurahByNumber = async (number: number): Promise<Surah> => {
  try {
    const response = await api.get<ApiResponse<Surah>>(`/surahs/${number}`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching surah ${number}:`, error);
    throw error;
  }
};