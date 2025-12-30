import { Request, Response, NextFunction } from 'express';
import { testService } from '../services/test.service';

export class TestController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const tests = await testService.findAll();
      return res.json(tests);
    } catch (error) {
      next(error);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const test = await testService.findByCode(req.params.code);
      return res.json(test);
    } catch (error) {
      next(error);
    }
  }

  async subtests(req: Request, res: Response, next: NextFunction) {
    try {
      const subtests = await testService.getSubtests(req.params.code);
      return res.json(subtests);
    } catch (error) {
      next(error);
    }
  }

  async items(req: Request, res: Response, next: NextFunction) {
    try {
      const subtestCode = req.query.subtest as string | undefined;
      const items = await testService.getItems(req.params.code, subtestCode);
      return res.json(items);
    } catch (error) {
      next(error);
    }
  }

  async normative(req: Request, res: Response, next: NextFunction) {
    try {
      const tables = await testService.getNormativeTables(req.params.code);
      return res.json(tables);
    } catch (error) {
      next(error);
    }
  }
}

export const testController = new TestController();
