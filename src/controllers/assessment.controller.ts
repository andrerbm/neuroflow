import { Request, Response, NextFunction } from 'express';
import { assessmentService } from '../services/assessment.service';

export class AssessmentController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const status = req.query.status as string | undefined;

      const result = await assessmentService.findAll(req.user!.userId, page, limit, status);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const assessment = await assessmentService.findById(req.params.id, req.user!.userId);
      return res.json(assessment);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const assessment = await assessmentService.create(req.body, req.user!.userId);
      return res.status(201).json(assessment);
    } catch (error) {
      next(error);
    }
  }

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const assessment = await assessmentService.update(req.params.id, req.body, req.user!.userId);
      return res.json(assessment);
    } catch (error) {
      next(error);
    }
  }

  async destroy(req: Request, res: Response, next: NextFunction) {
    try {
      const result = await assessmentService.delete(req.params.id, req.user!.userId);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async submitResponses(req: Request, res: Response, next: NextFunction) {
    try {
      const assessment = await assessmentService.submitResponses(req.params.id, req.body, req.user!.userId);
      return res.json(assessment);
    } catch (error) {
      next(error);
    }
  }

  async getResponses(req: Request, res: Response, next: NextFunction) {
    try {
      const responses = await assessmentService.getResponses(req.params.id, req.user!.userId);
      return res.json(responses);
    } catch (error) {
      next(error);
    }
  }
}

export const assessmentController = new AssessmentController();
