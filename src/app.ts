import express from 'express';
import cors from 'cors';
import { errorMiddleware } from './middlewares/error.middleware';

// Routes
import authRoutes from './routes/auth.routes';
import patientRoutes from './routes/patient.routes';
import testRoutes from './routes/test.routes';
import assessmentRoutes from './routes/assessment.routes';
import scoringRoutes from './routes/scoring.routes';
import reportRoutes from './routes/report.routes';

const app = express();

// Middlewares
app.use(cors({
  origin: process.env.CORS_ORIGIN || '*',
  credentials: true
}));
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/tests', testRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/scoring', scoringRoutes);
app.use('/api/reports', reportRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'neuroflow-api',
    timestamp: new Date().toISOString(),
    version: '1.0.0'
  });
});

// API info
app.get('/api', (req, res) => {
  res.json({
    name: 'Neuroflow API',
    version: '1.0.0',
    description: 'Sistema de Avaliacao Neuropsicologica Automatizada',
    endpoints: {
      auth: '/api/auth',
      patients: '/api/patients',
      tests: '/api/tests',
      assessments: '/api/assessments',
      scoring: '/api/scoring',
      reports: '/api/reports'
    }
  });
});

// Error handling
app.use(errorMiddleware);

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`
  });
});

export default app;
