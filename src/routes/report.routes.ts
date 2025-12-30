import { Router } from 'express';
import { reportController } from '../controllers/report.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Todas as rotas requerem autenticacao
router.use(authMiddleware);

// POST /api/reports/:assessmentId/generate - Gerar relatorio
router.post('/:assessmentId/generate', reportController.generate);

// GET /api/reports/:assessmentId - Listar relatorios de uma avaliacao
router.get('/:assessmentId', reportController.list);

// GET /api/reports/:assessmentId/:reportId - Obter relatorio especifico
router.get('/:assessmentId/:reportId', reportController.show);

export default router;
