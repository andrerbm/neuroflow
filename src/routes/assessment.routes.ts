import { Router } from 'express';
import { assessmentController } from '../controllers/assessment.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import {
  createAssessmentSchema,
  updateAssessmentSchema,
  submitResponsesSchema,
  assessmentIdSchema
} from '../models/assessment.model';

const router = Router();

// Todas as rotas requerem autenticacao
router.use(authMiddleware);

// GET /api/assessments
router.get('/', assessmentController.index);

// POST /api/assessments
router.post('/', validateRequest(createAssessmentSchema), assessmentController.create);

// GET /api/assessments/:id
router.get('/:id', validateRequest(assessmentIdSchema), assessmentController.show);

// PUT /api/assessments/:id
router.put('/:id', validateRequest(updateAssessmentSchema), assessmentController.update);

// DELETE /api/assessments/:id
router.delete('/:id', validateRequest(assessmentIdSchema), assessmentController.destroy);

// POST /api/assessments/:id/responses
router.post('/:id/responses', validateRequest(submitResponsesSchema), assessmentController.submitResponses);

// GET /api/assessments/:id/responses
router.get('/:id/responses', validateRequest(assessmentIdSchema), assessmentController.getResponses);

export default router;
