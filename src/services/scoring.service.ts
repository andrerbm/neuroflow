import prisma from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { BPAScoringEngine } from '../scoring-engines/bpa.engine';
import { RAVLTScoringEngine } from '../scoring-engines/ravlt.engine';
import { BaseScoringEngine, PatientProfile } from '../scoring-engines/base.engine';

export class ScoringService {
  private engines: Map<string, BaseScoringEngine> = new Map();

  constructor() {
    this.engines.set('BPA', new BPAScoringEngine(prisma));
    this.engines.set('RAVLT', new RAVLTScoringEngine(prisma));
    // Adicionar outros engines conforme implementados
    // this.engines.set('BFP', new BFPScoringEngine(prisma));
    // this.engines.set('NEUPSILIN', new NEUPSILINScoringEngine(prisma));
  }

  async scoreAssessment(assessmentId: string, userId: string) {
    // Buscar avaliacao com respostas
    const assessment = await prisma.assessment.findFirst({
      where: { id: assessmentId, userId },
      include: {
        patient: true,
        test: true,
        responses: true,
      },
    });

    if (!assessment) {
      throw new AppError('Avaliacao nao encontrada', 404);
    }

    if (assessment.responses.length === 0) {
      throw new AppError('Nenhuma resposta registrada para esta avaliacao', 400);
    }

    // Obter engine apropriado
    const engine = this.engines.get(assessment.test.code);
    if (!engine) {
      throw new AppError(`Engine de scoring nao disponivel para o teste ${assessment.test.code}`, 400);
    }

    // Preparar perfil do paciente
    const patientProfile: PatientProfile = {
      age: this.calculateAge(assessment.patient.birthDate),
      gender: assessment.patient.gender as 'MALE' | 'FEMALE' | 'OTHER',
      educationYears: assessment.patient.educationYears,
      region: assessment.patient.region || undefined,
    };

    // Converter respostas para formato do engine
    const responsesMap = this.parseResponses(assessment.test.code, assessment.responses);

    // Calcular escores brutos
    const rawResults = engine.calculateRawScores(responsesMap);

    // Aplicar normas
    const normalizedResults = await engine.applyNormativeData(rawResults, patientProfile);

    // Salvar resultados
    await this.saveResults(assessmentId, normalizedResults);

    // Atualizar status da avaliacao
    await prisma.assessment.update({
      where: { id: assessmentId },
      data: {
        status: 'SCORED',
        completedAt: assessment.completedAt || new Date(),
      },
    });

    return this.getResults(assessmentId, userId);
  }

  async getResults(assessmentId: string, userId: string) {
    const assessment = await prisma.assessment.findFirst({
      where: { id: assessmentId, userId },
      include: {
        patient: {
          select: {
            id: true,
            code: true,
            name: true,
            birthDate: true,
            gender: true,
            educationYears: true,
          },
        },
        test: {
          select: { code: true, name: true },
        },
        results: {
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!assessment) {
      throw new AppError('Avaliacao nao encontrada', 404);
    }

    return {
      assessmentId: assessment.id,
      testCode: assessment.test.code,
      testName: assessment.test.name,
      patient: {
        ...assessment.patient,
        age: this.calculateAge(assessment.patient.birthDate),
      },
      status: assessment.status,
      results: assessment.results,
      scoredAt: assessment.results[0]?.createdAt,
    };
  }

  private parseResponses(testCode: string, responses: any[]): Map<string, any> {
    const map = new Map();

    switch (testCode) {
      case 'BPA':
        // Agrupar por subteste
        responses.forEach(r => {
          const metadata = r.metadata || {};
          map.set(r.itemCode, {
            subtest: r.itemCode,
            acertos: metadata.acertos || 0,
            erros: metadata.erros || 0,
            omissoes: metadata.omissoes || 0,
          });
        });
        break;

      case 'RAVLT':
        // Estrutura especial do RAVLT
        const ravltData: any = {
          A1: [], A2: [], A3: [], A4: [], A5: [],
          B1: [], A6: [], A7: [],
        };

        responses.forEach(r => {
          if (ravltData[r.itemCode] !== undefined) {
            ravltData[r.itemCode] = JSON.parse(r.value);
          }
          if (r.itemCode === 'RECOGNITION') {
            ravltData.recognition = JSON.parse(r.value);
          }
        });

        map.set('RAVLT', ravltData);
        break;

      default:
        // Formato generico
        responses.forEach(r => {
          map.set(r.itemCode, r.rawValue ?? r.value);
        });
    }

    return map;
  }

  private async saveResults(assessmentId: string, results: any[]) {
    // Limpar resultados anteriores
    await prisma.result.deleteMany({
      where: { assessmentId },
    });

    // Salvar novos resultados
    await prisma.result.createMany({
      data: results.map(r => ({
        assessmentId,
        subtestCode: r.subtestCode,
        factorCode: r.factorCode,
        facetCode: r.facetCode,
        indexCode: r.indexCode,
        rawScore: r.rawScore,
        percentile: r.percentile,
        zScore: r.zScore,
        tScore: r.tScore,
        scaledScore: r.scaledScore,
        classification: r.classification,
        qualitativeNote: r.qualitativeNote,
        normativeRef: r.normativeRef,
      })),
    });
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

export const scoringService = new ScoringService();
