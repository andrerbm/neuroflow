import { Router } from 'express';
import { patientController } from '../controllers/patient.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { createPatientSchema, updatePatientSchema, patientIdSchema } from '../models/patient.model';

const router = Router();

// Todas as rotas requerem autenticacao
router.use(authMiddleware);

// GET /api/patients
router.get('/', patientController.index);

// POST /api/patients
router.post('/', validateRequest(createPatientSchema), patientController.create);

// GET /api/patients/:id
router.get('/:id', validateRequest(patientIdSchema), patientController.show);

// PUT /api/patients/:id
router.put('/:id', validateRequest(updatePatientSchema), patientController.update);

// DELETE /api/patients/:id
router.delete('/:id', validateRequest(patientIdSchema), patientController.destroy);

// GET /api/patients/:id/assessments
router.get('/:id/assessments', validateRequest(patientIdSchema), patientController.assessments);

export default router;
