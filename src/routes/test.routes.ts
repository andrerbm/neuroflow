import { Router } from 'express';
import { testController } from '../controllers/test.controller';
import { authMiddleware } from '../middlewares/auth.middleware';

const router = Router();

// Todas as rotas requerem autenticacao
router.use(authMiddleware);

// GET /api/tests
router.get('/', testController.index);

// GET /api/tests/:code
router.get('/:code', testController.show);

// GET /api/tests/:code/subtests
router.get('/:code/subtests', testController.subtests);

// GET /api/tests/:code/items
router.get('/:code/items', testController.items);

// GET /api/tests/:code/normative
router.get('/:code/normative', testController.normative);

export default router;
