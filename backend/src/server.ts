import express, {Application, Request, Response, NextFunction} from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import dotenv from 'dotenv';
import rateLimit from 'express-rate-limit';
import { connectDB } from './config/database';
import surahRoutes from './routes/surah.routes';
import juzRoutes from './routes/juz.routes';

// load enviroment variables
dotenv.config()

// Initialize express
const app: Application = express();
const PORT = process.env.PORT || 5000;

// ============================================
// MIDDLEWARES (Order matters!)
// ============================================

// 1. Security headers (FIRST - protects all routes)
app.use(helmet());

// 2. CORS (Allow frontend to access API)
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  credentials: true
}));

// 3. Body parsers (Parse JSON requests)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Request logging (Development only)
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
}

// 5. Rate limiting (Prevent abuse)
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // 100 requests per IP
  message: 'Too many requests, please try again later'
});

app.use('/api/', limiter);

// ============================================
// ROUTES
// ============================================

// Health check
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

app.use('/api/surahs', surahRoutes);
app.use('/api/juz', juzRoutes);

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Cannot ${req.method} ${req.path}`
  });
});

// Global error handler (LAST middleware)
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error('Error:', err.stack);
  res.status(500).json({
    error: 'Internal Server Error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// ============================================
// START SERVER
// ============================================

const startServer = async () => {
  await connectDB();
  
  app.listen(PORT, () => {
    console.log(`
      ╔════════════════════════════════════════╗
      ║   🕌 Quran App Backend Server         
      ║   Port: ${PORT}                      
      ║   Environment: ${process.env.NODE_ENV || 'development'} 
      ╚════════════════════════════════════════╝
    `);
  });
};

startServer();

// Handle unhandled promise rejections
process.on('unhandledRejection', (err: Error) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(err.name, err.message);
  process.exit(1);
});