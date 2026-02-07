import { Request, Response } from 'express';
import { Surah, Ayah, Word } from '../models';
import { Op } from 'sequelize';

// ============================================
// GET ALL JUZ METADATA
// ============================================
export const getAllJuz = async (req: Request, res: Response) => {
  try {
    // Get min/max ayah info for each juz
    const juzData = await Ayah.findAll({
      attributes: [
        'juzNumber',
        [Ayah.sequelize!.fn('MIN', Ayah.sequelize!.col('ayah_number')), 'firstAyah'],
        [Ayah.sequelize!.fn('MAX', Ayah.sequelize!.col('ayah_number')), 'lastAyah'],
        [Ayah.sequelize!.fn('COUNT', Ayah.sequelize!.col('id')), 'totalAyahs'],
      ],
      where: {
        juzNumber: {
          [Op.ne]: null,
        },
      },
      group: ['juzNumber'],
      order: [['juzNumber', 'ASC']],
    });

    res.json({
      success: true,
      count: juzData.length,
      data: juzData,
    });
  } catch (error) {
    console.error('Error in getAllJuz:', error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch juz data',
    });
  }
};

// ============================================
// GET AYAHS FOR SPECIFIC JUZ
// ============================================
export const getJuzAyahs = async (req: Request, res: Response) => {
  try {
    const { number } = req.params;
    const juzNumber = parseInt(String(number));

    if (isNaN(juzNumber) || juzNumber < 1 || juzNumber > 30) {
      return res.status(400).json({
        success: false,
        error: 'Invalid juz number. Must be between 1 and 30.',
      });
    }

    // Get all ayahs for this juz with their words
    const ayahs = await Ayah.findAll({
      where: { juzNumber },
      include: [
        {
          model: Surah,
          as: 'surah',
          attributes: ['id', 'number', 'nameArabic', 'nameEnglish', 'nameTransliteration'],
        },
        {
          model: Word,
          as: 'words',
          attributes: [
            'id',
            'wordPosition',
            'textArabic',
            'textUthmani',
            'transliteration',
            'audioStartTime',
            'audioEndTime',
          ],
          order: [['wordPosition', 'ASC']],
        },
      ],
      order: [
        ['surahId', 'ASC'],
        ['ayahNumber', 'ASC'],
      ],
    });

    if (ayahs.length === 0) {
      return res.status(404).json({
        success: false,
        error: `No ayahs found for Juz ${juzNumber}`,
      });
    }

    res.json({
      success: true,
      juzNumber,
      count: ayahs.length,
      data: ayahs,
    });
  } catch (error) {
    console.error(`Error in getJuzAyahs for juz ${req.params.number}:`, error);
    res.status(500).json({
      success: false,
      error: 'Failed to fetch juz ayahs',
    });
  }
};

export default {
  getAllJuz,
  getJuzAyahs,
};