import { PrismaClient } from '@prisma/client';
import { percentileToZScore } from '../utils/statistics';

export interface ScoringResult {
  subtestCode?: string;
  factorCode?: string;
  facetCode?: string;
  indexCode?: string;
  rawScore: number;
  percentile?: number;
  zScore?: number;
  tScore?: number;
  scaledScore?: number;
  classification?: string;
  qualitativeNote?: string;
  normativeRef?: string;
}

export interface PatientProfile {
  age: number;
  gender: 'MALE' | 'FEMALE' | 'OTHER';
  educationYears: number;
  region?: string;
}

export abstract class BaseScoringEngine {
  protected prisma: PrismaClient;
  protected testCode: string;

  constructor(prisma: PrismaClient, testCode: string) {
    this.prisma = prisma;
    this.testCode = testCode;
  }

  abstract calculateRawScores(responses: Map<string, any>): ScoringResult[];

  abstract applyNormativeData(
    rawResults: ScoringResult[],
    patient: PatientProfile
  ): Promise<ScoringResult[]>;

  protected async getNormativeEntry(
    subtestCode: string,
    rawScore: number,
    patient: PatientProfile
  ) {
    return this.prisma.normativeEntry.findFirst({
      where: {
        normativeTable: {
          test: { code: this.testCode },
          subtest: { code: subtestCode }
        },
        ageMin: { lte: patient.age },
        ageMax: { gte: patient.age },
        OR: [
          { gender: patient.gender },
          { gender: null }
        ],
        educationMin: { lte: patient.educationYears },
        educationMax: { gte: patient.educationYears },
        rawScore: rawScore
      }
    });
  }

  protected classify(percentile: number): string {
    if (percentile <= 2) return 'Muito Inferior';
    if (percentile <= 8) return 'Inferior';
    if (percentile <= 24) return 'Medio Inferior';
    if (percentile <= 74) return 'Medio';
    if (percentile <= 90) return 'Medio Superior';
    if (percentile <= 97) return 'Superior';
    return 'Muito Superior';
  }

  protected percentileToZScore(percentile: number): number {
    return percentileToZScore(percentile);
  }

  protected zScoreToTScore(zScore: number): number {
    return (zScore * 10) + 50;
  }

  protected zScoreToScaledScore(zScore: number): number {
    return (zScore * 3) + 10;
  }
}
