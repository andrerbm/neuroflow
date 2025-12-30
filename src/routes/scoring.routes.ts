import { Router } from 'express';
import { scoringController } from '../controllers/scoring.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { scoringRequestSchema } from '../models/scoring.model';

const router = Router();

// Todas as rotas requerem autenticacao
router.use(authMiddleware);

// POST /api/scoring/:assessmentId - Executar correcao
router.post('/:assessmentId', validateRequest(scoringRequestSchema), scoringController.score);

// GET /api/scoring/:assessmentId/results - Obter resultados
router.get('/:assessmentId/results', validateRequest(scoringRequestSchema), scoringController.getResults);

export default router;
