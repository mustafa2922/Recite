import api from './api';
import type { Ayah } from '../types/quran.types';

// ============================================
// INTERFACES
// ============================================
interface JuzMetadata {
  juzNumber: number;
  firstAyah: number;
  lastAyah: number;
  totalAyahs: number;
}

interface JuzAyahsResponse {
  success: boolean;
  juzNumber: number;
  count: number;
  data: Ayah[];
}

interface JuzListResponse {
  success: boolean;
  count: number;
  data: JuzMetadata[];
}

// ============================================
// FETCH ALL JUZ METADATA
// ============================================
export const getAllJuz = async (): Promise<JuzMetadata[]> => {
  try {
    const response = await api.get<JuzListResponse>('/juz');
    return response.data.data;
  } catch (error) {
    console.error('Error fetching juz list:', error);
    throw error;
  }
};

// ============================================
// FETCH AYAHS FOR SPECIFIC JUZ
// ============================================
export const getJuzAyahs = async (juzNumber: number): Promise<Ayah[]> => {
  try {
    const response = await api.get<JuzAyahsResponse>(`/juz/${juzNumber}`);
    return response.data.data;
  } catch (error) {
    console.error(`Error fetching ayahs for Juz ${juzNumber}:`, error);
    throw error;
  }
};

export default {
  getAllJuz,
  getJuzAyahs,
};