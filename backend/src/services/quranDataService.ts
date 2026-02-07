import axios from 'axios';

const QURAN_API = axios.create({
  baseURL: 'https://api.quran.com/api/v4',
  timeout: 30000,
});

// ============================================
// INTERFACES (MATCHING ACTUAL API RESPONSE)
// ============================================

interface TranslatedName {
  language_name: string;
  name: string;
}

interface ChapterInfo {
  id: number;
  revelation_place: string;  // "makkah" or "madinah"
  revelation_order: number;
  bismillah_pre: boolean;
  name_simple: string;
  name_complex: string;
  name_arabic: string;
  verses_count: number;
  pages: number[];
  translated_name: TranslatedName;
}

interface Translation {
  text: string;
  language_name: string;
}

interface Transliteration {
  text: string;
  language_name: string;
}

interface WordData {
  id: number;
  position: number;
  audio_url?: string;
  char_type_name?: string;
  text_uthmani: string;
  text_imlaei?: string;
  text_indopak?: string;
  verse_key: string;
  class_name?: string;
  line_number?: number;
  page_number?: number;
  code_v1?: string;
  translation?: Translation;
  transliteration?: Transliteration;
}

interface VerseData {
  id: number;
  verse_number: number;
  verse_key: string;
  juz_number: number;
  hizb_number: number;
  rub_el_hizb_number: number;
  ruku_number: number;
  manzil_number: number;
  sajdah_number: number | null;
  page_number: number;
  text_uthmani: string;
  text_indopak?: string;
  text_imlaei?: string;
  words: WordData[];
}

interface ChaptersResponse {
  chapters: ChapterInfo[];
}

interface Pagination {
  per_page: number;
  current_page: number;
  next_page: number | null;
  total_pages: number;
  total_records: number;
}

interface VersesResponse {
  verses: VerseData[];
  pagination?: Pagination;
}

// ============================================
// FETCH ALL CHAPTERS (SURAHS) METADATA
// ============================================
export const fetchAllChapters = async (): Promise<ChapterInfo[]> => {
  try {
    console.log('📚 Fetching all chapters metadata from Quran.com...');
    
    const response = await QURAN_API.get<ChaptersResponse>('/chapters', {
      params: {
        language: 'en',
      },
    });

    console.log(`✅ Retrieved ${response.data.chapters.length} chapters`);
    return response.data.chapters;
  } catch (error) {
    console.error('❌ Error fetching chapters:', error);
    throw error;
  }
};

// ============================================
// FETCH VERSES FOR A CHAPTER (WITH PAGINATION)
// ============================================
export const fetchChapterVerses = async (
  chapterNumber: number,
  page: number = 1
): Promise<VersesResponse> => {
  try {
    console.log(`📖 Fetching verses for chapter ${chapterNumber} (page ${page})...`);

    const response = await QURAN_API.get<VersesResponse>(
      `/verses/by_chapter/${chapterNumber}`,
      {
        params: {
          language: 'en',
          words: true,
          word_fields: 'text_uthmani,text_imlaei,verse_key,translation,transliteration',
          translation_fields: 'text,language_name',
          per_page: 50,
          page: page,
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(`❌ Error fetching verses for chapter ${chapterNumber}:`, error);
    throw error;
  }
};

// ============================================
// FETCH ALL VERSES (HANDLES PAGINATION)
// ============================================
export const fetchAllChapterVerses = async (
  chapterNumber: number
): Promise<VerseData[]> => {
  const allVerses: VerseData[] = [];
  let currentPage = 1;
  let hasMorePages = true;

  while (hasMorePages) {
    const response = await fetchChapterVerses(chapterNumber, currentPage);
    
    allVerses.push(...response.verses);

    if (response.pagination && response.pagination.next_page) {
      currentPage = response.pagination.next_page;
      console.log(`   📄 Page ${currentPage}/${response.pagination.total_pages}...`);
      
      // Wait 500ms between page requests
      await new Promise((resolve) => setTimeout(resolve, 500));
    } else {
      hasMorePages = false;
    }
  }

  console.log(`✅ Retrieved all ${allVerses.length} verses for chapter ${chapterNumber}`);
  return allVerses;
};

// ============================================
// FETCH SINGLE VERSE (For word-by-word data)
// ============================================
export const fetchWordsForAyah = async (
  surahNumber: number,
  ayahNumber: number
): Promise<{ verse?: VerseData; verses?: VerseData[] }> => {
  try {
    const response = await QURAN_API.get(
      `/verses/by_key/${surahNumber}:${ayahNumber}`,
      {
        params: {
          language: 'en',
          words: true,
          word_fields: 'text_uthmani,text_imlaei,translation,transliteration',
          translation_fields: 'text,language_name',
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error(`❌ Error fetching words for ${surahNumber}:${ayahNumber}:`, error);
    throw error;
  }
};

export default {
  fetchAllChapters,
  fetchChapterVerses,
  fetchAllChapterVerses,
  fetchWordsForAyah,
};


const test = async () => {
  let data = await fetchAllChapterVerses(1)
  console.log(data)
}

test()