import { PrismaClient } from '@prisma/client';
import { BaseScoringEngine, ScoringResult, PatientProfile } from './base.engine';

interface BPAResponse {
  subtest: 'AC' | 'AA' | 'AD';
  acertos: number;
  erros: number;
  omissoes: number;
}

export class BPAScoringEngine extends BaseScoringEngine {
  constructor(prisma: PrismaClient) {
    super(prisma, 'BPA');
  }

  calculateRawScores(responses: Map<string, BPAResponse>): ScoringResult[] {
    const results: ScoringResult[] = [];

    // Calcular resultado de cada subteste
    for (const [subtestCode, response] of responses) {
      const rawScore = response.acertos - response.erros - response.omissoes;

      results.push({
        subtestCode,
        rawScore,
        qualitativeNote: this.analyzePerformance(response)
      });
    }

    // Calcular Capacidade Geral de Atencao
    const totalRaw = results.reduce((sum, r) => sum + r.rawScore, 0);
    results.push({
      indexCode: 'CAPACIDADE_GERAL',
      rawScore: totalRaw
    });

    return results;
  }

  async applyNormativeData(
    rawResults: ScoringResult[],
    patient: PatientProfile
  ): Promise<ScoringResult[]> {
    const normalizedResults: ScoringResult[] = [];

    for (const result of rawResults) {
      const code = result.subtestCode || result.indexCode;

      // Buscar entrada normativa mais proxima
      const normEntry = await this.findNormativeEntry(
        code!,
        result.rawScore,
        patient
      );

      if (normEntry) {
        const zScore = this.percentileToZScore(normEntry.percentile);

        normalizedResults.push({
          ...result,
          percentile: normEntry.percentile,
          zScore: Math.round(zScore * 100) / 100,
          tScore: Math.round(this.zScoreToTScore(zScore)),
          classification: this.classify(normEntry.percentile),
          normativeRef: `Norma ${patient.age} anos, ${patient.educationYears} anos escolaridade`
        });
      } else {
        // Sem norma disponivel, mantem apenas escore bruto
        normalizedResults.push({
          ...result,
          qualitativeNote: (result.qualitativeNote || '') +
            ' [Norma nao disponivel para este perfil]'
        });
      }
    }

    return normalizedResults;
  }

  private async findNormativeEntry(
    code: string,
    rawScore: number,
    patient: PatientProfile
  ) {
    // Buscar entradas para a faixa do paciente
    const entries = await this.prisma.normativeEntry.findMany({
      where: {
        normativeTable: {
          test: { code: this.testCode }
        },
        ageMin: { lte: patient.age },
        ageMax: { gte: patient.age },
        OR: [
          { gender: patient.gender },
          { gender: null }
        ]
      },
      orderBy: { rawScore: 'asc' }
    });

    if (entries.length === 0) return null;

    // Encontrar entradas para interpolacao
    let lower = entries[0];
    let upper = entries[entries.length - 1];

    for (const entry of entries) {
      if (entry.rawScore <= rawScore) lower = entry;
      if (entry.rawScore >= rawScore && entry.rawScore < upper.rawScore) {
        upper = entry;
        break;
      }
    }

    // Interpolacao linear
    if (lower.rawScore === upper.rawScore) {
      return lower;
    }

    const ratio = (rawScore - lower.rawScore) / (upper.rawScore - lower.rawScore);
    const interpolatedPercentile = lower.percentile + ratio * (upper.percentile - lower.percentile);

    return {
      ...lower,
      percentile: Math.round(interpolatedPercentile)
    };
  }

  private analyzePerformance(response: BPAResponse): string {
    const notes: string[] = [];

    const totalRespostas = response.acertos + response.erros + response.omissoes;
    const taxaErro = totalRespostas > 0 ? (response.erros / totalRespostas) * 100 : 0;
    const taxaOmissao = totalRespostas > 0 ? (response.omissoes / totalRespostas) * 100 : 0;

    if (taxaErro > 20) {
      notes.push('Alta taxa de erros - possivel impulsividade');
    }

    if (taxaOmissao > 30) {
      notes.push('Alta taxa de omissoes - possivel lentidao ou desatencao');
    }

    return notes.join('; ');
  }
}
