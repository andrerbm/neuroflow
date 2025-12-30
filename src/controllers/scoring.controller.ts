import { Request, Response, NextFunction } from 'express';
import { scoringService } from '../services/scoring.service';

export class ScoringController {
  async score(req: Request, res: Response, next: NextFunction) {
    try {
      const results = await scoringService.scoreAssessment(
        req.params.assessmentId,
        req.user!.userId
      );
      return res.json(results);
    } catch (error) {
      next(error);
    }
  }

  async getResults(req: Request, res: Response, next: NextFunction) {
    try {
      const results = await scoringService.getResults(
        req.params.assessmentId,
        req.user!.userId
      );
      return res.json(results);
    } catch (error) {
      next(error);
    }
  }
}

export const scoringController = new ScoringController();
