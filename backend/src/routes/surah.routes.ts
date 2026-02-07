import express from 'express';
import { getAllSurahs, getSurahByNumber } from '../controllers/surahController';

const router = express.Router();

// GET /api/surahs - Get all surahs
router.get('/', getAllSurahs);

// GET /api/surahs/:number - Get specific surah
router.get('/:number', getSurahByNumber);

export default router;