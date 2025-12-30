import { Request, Response, NextFunction } from 'express';
import prisma from '../config/database';
import { AppError } from '../middlewares/error.middleware';

export class ReportController {
  async generate(req: Request, res: Response, next: NextFunction) {
    try {
      const { assessmentId } = req.params;
      const { type = 'SCORING_SUMMARY', format = 'JSON' } = req.body;

      // Verificar se a avaliacao existe e tem resultados
      const assessment = await prisma.assessment.findFirst({
        where: { id: assessmentId, userId: req.user!.userId },
        include: {
          patient: true,
          test: true,
          results: true,
        },
      });

      if (!assessment) {
        throw new AppError('Avaliacao nao encontrada', 404);
      }

      if (assessment.results.length === 0) {
        throw new AppError('Avaliacao ainda nao foi pontuada', 400);
      }

      // Gerar conteudo do relatorio
      const content = this.generateReportContent(assessment);

      // Salvar relatorio (content como string JSON para SQLite)
      const report = await prisma.report.create({
        data: {
          assessmentId,
          type,
          format,
          content: JSON.stringify(content),
        },
      });

      // Atualizar status da avaliacao
      await prisma.assessment.update({
        where: { id: assessmentId },
        data: { status: 'REPORTED' },
      });

      return res.status(201).json(report);
    } catch (error) {
      next(error);
    }
  }

  async list(req: Request, res: Response, next: NextFunction) {
    try {
      const { assessmentId } = req.params;

      // Verificar acesso
      const assessment = await prisma.assessment.findFirst({
        where: { id: assessmentId, userId: req.user!.userId },
      });

      if (!assessment) {
        throw new AppError('Avaliacao nao encontrada', 404);
      }

      const reports = await prisma.report.findMany({
        where: { assessmentId },
        orderBy: { generatedAt: 'desc' },
      });

      return res.json(reports);
    } catch (error) {
      next(error);
    }
  }

  async show(req: Request, res: Response, next: NextFunction) {
    try {
      const { assessmentId, reportId } = req.params;

      // Verificar acesso
      const assessment = await prisma.assessment.findFirst({
        where: { id: assessmentId, userId: req.user!.userId },
      });

      if (!assessment) {
        throw new AppError('Avaliacao nao encontrada', 404);
      }

      const report = await prisma.report.findFirst({
        where: { id: reportId, assessmentId },
      });

      if (!report) {
        throw new AppError('Relatorio nao encontrado', 404);
      }

      return res.json(report);
    } catch (error) {
      next(error);
    }
  }

  private generateReportContent(assessment: any) {
    const age = this.calculateAge(assessment.patient.birthDate);

    return {
      header: {
        title: `Relatorio de Avaliacao - ${assessment.test.name}`,
        generatedAt: new Date().toISOString(),
        testCode: assessment.test.code,
        testName: assessment.test.name,
      },
      patient: {
        code: assessment.patient.code,
        name: assessment.patient.name || 'Nao informado',
        age,
        gender: assessment.patient.gender,
        educationYears: assessment.patient.educationYears,
        educationLevel: assessment.patient.educationLevel,
      },
      assessment: {
        id: assessment.id,
        referralReason: assessment.referralReason,
        startedAt: assessment.startedAt,
        completedAt: assessment.completedAt,
        notes: assessment.notes,
      },
      results: assessment.results.map((r: any) => ({
        code: r.subtestCode || r.factorCode || r.facetCode || r.indexCode,
        rawScore: r.rawScore,
        percentile: r.percentile,
        zScore: r.zScore,
        tScore: r.tScore,
        classification: r.classification,
        qualitativeNote: r.qualitativeNote,
      })),
      summary: this.generateSummary(assessment.results),
    };
  }

  private generateSummary(results: any[]) {
    const classifications = results
      .filter(r => r.classification)
      .map(r => r.classification);

    const counts: Record<string, number> = {};
    classifications.forEach(c => {
      counts[c] = (counts[c] || 0) + 1;
    });

    const predominant = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])[0];

    return {
      totalMeasures: results.length,
      classificationCounts: counts,
      predominantClassification: predominant ? predominant[0] : null,
      qualitativeNotes: results
        .filter(r => r.qualitativeNote)
        .map(r => r.qualitativeNote),
    };
  }

  private calculateAge(birthDate: Date): number {
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    return age;
  }
}

export const reportController = new ReportController();
