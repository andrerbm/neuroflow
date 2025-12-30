import { Router } from 'express';
import { authController } from '../controllers/auth.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { registerSchema, loginSchema, refreshTokenSchema } from '../models/auth.model';

const router = Router();

// POST /api/auth/register
router.post('/register', validateRequest(registerSchema), authController.register);

// POST /api/auth/login
router.post('/login', validateRequest(loginSchema), authController.login);

// POST /api/auth/refresh
router.post('/refresh', validateRequest(refreshTokenSchema), authController.refresh);

// GET /api/auth/me (protegido)
router.get('/me', authMiddleware, authController.me);

export default router;
