import express from 'express';
import { getAllJuz, getJuzAyahs } from '../controllers/juzController';

const router = express.Router();

// GET /api/juz - Get all juz metadata
router.get('/', getAllJuz);

// GET /api/juz/:number - Get ayahs for specific juz
router.get('/:number', getJuzAyahs);

export default router;