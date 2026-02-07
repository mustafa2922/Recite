import { Request, Response } from 'express';
import { Surah, Ayah, Word } from '../models';

// ============================================
// GET ALL SURAHS
// ============================================
export const getAllSurahs = async (req: Request, res: Response) => {
  try {
    const surahs = await Surah.findAll({
      attributes: ['id', 'number', 'nameArabic', 'nameEnglish', 
                   'nameTransliteration', 'revelationType', 'totalAyahs'],
      order: [['number', 'ASC']],  // Sort by number (1, 2, 3...)
    });

    res.json({
      success: true,
      count: surahs.length,
      data: surahs
    });
  } catch (error) {
    console.error('Error in getAllSurahs:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch surahs'
    });
  }
};

// ============================================
// GET SINGLE SURAH BY NUMBER
// ============================================
export const getSurahByNumber = async (req: Request, res: Response) => {
  try {
    const { number } = req.params;

    const surah = await Surah.findOne({
      where: { number: parseInt(String(number)) },
      include: [
        {
          model: Ayah,
          as: 'ayahs',
          include: [
            {
              model: Word,
              as: 'words',
              order: [['wordPosition', 'ASC']]
            }
          ],
          order: [['ayahNumber', 'ASC']]
        }
      ],
      order: [
        [{ model: Ayah, as: 'ayahs' }, 'ayahNumber', 'ASC'],
        [
          { model: Ayah, as: 'ayahs' },
          { model: Word, as: 'words' },
          'wordPosition',
          'ASC'
        ]
      ]

    });

    if (!surah) {
      return res.status(404).json({
        success: false,
        error: 'Surah not found'
      });
    }

    res.json({
      success: true,
      data: surah
    });
  } catch (error) {
    console.error('Error in getSurahByNumber:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch surah'
    });
  }
};