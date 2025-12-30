import { Request, Response, NextFunction } from 'express';
import { patientService } from '../services/patient.service';

export class PatientController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;

      const result = await patientService.findAll(req.user!.userId, page, limit);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const patient = await patientService.findById(req.params.id, req.user!.userId);
      return res.json(patient);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const patient = await patientService.create(req.body, req.user!.userId);
      return res.status(201).json(patient);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const patient = await patientService.update(req.params.id, req.body, req.user!.userId);
      return res.json(patient);
    } catch (error) {
      next(error);
    }
  }

  async destroy(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await patientService.delete(req.params.id, req.user!.userId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async assessments(req: Request, res: Response, next: NextFunction) {
    try {
      const assessments = await patientService.getAssessments(req.params.id, req.user!.userId);
      return res.json(assessments);
    } catch (error) {
      next(error);
    }
  }
}

export const patientController = new PatientController();
