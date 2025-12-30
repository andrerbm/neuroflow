import { PrismaClient } from '@prisma/client';
import { BaseScoringEngine, ScoringResult, PatientProfile } from './base.engine';

interface RAVLTResponses {
  A1: string[];
  A2: string[];
  A3: string[];
  A4: string[];
  A5: string[];
  B1: string[];
  A6: string[];
  A7: string[];
  recognition?: {
    hits: number;
    falsePositives: number;
  };
}

// Lista A padrao (Malloy-Diniz)
const LISTA_A = [
  'tambor', 'cortina', 'sino', 'cafe', 'escola',
  'pai', 'lua', 'jardim', 'chapeu', 'campones',
  'nariz', 'peru', 'cor', 'casa', 'rio'
];

// Lista B padrao (distratora)
const LISTA_B = [
  'mesa', 'pastor', 'ave', 'sapato', 'forno',
  'montanha', 'oculos', 'toalha', 'nuvem', 'barco',
  'cordeiro', 'arma', 'lapis', 'igreja', 'peixe'
];

export class RAVLTScoringEngine extends BaseScoringEngine {
  constructor(prisma: PrismaClient) {
    super(prisma, 'RAVLT');
  }

  calculateRawScores(responses: Map<string, RAVLTResponses>): ScoringResult[] {
    const data = responses.get('RAVLT')!;
    const results: ScoringResult[] = [];

    // Escores por tentativa
    const a1 = this.countCorrect(data.A1, LISTA_A);
    const a2 = this.countCorrect(data.A2, LISTA_A);
    const a3 = this.countCorrect(data.A3, LISTA_A);
    const a4 = this.countCorrect(data.A4, LISTA_A);
    const a5 = this.countCorrect(data.A5, LISTA_A);
    const b1 = this.countCorrect(data.B1, LISTA_B);
    const a6 = this.countCorrect(data.A6, LISTA_A);
    const a7 = this.countCorrect(data.A7, LISTA_A);

    // Resultados por tentativa
    const trials = ['A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'A6', 'A7'];
    const scores = [a1, a2, a3, a4, a5, b1, a6, a7];

    trials.forEach((trial, i) => {
      results.push({
        subtestCode: trial,
        rawScore: scores[i]
      });
    });

    // Indices calculados

    // 1. Escore Total (soma A1-A5)
    const escoreTotal = a1 + a2 + a3 + a4 + a5;
    results.push({
      indexCode: 'ESCORE_TOTAL',
      rawScore: escoreTotal
    });

    // 2. Aprendizagem ao Longo das Tentativas (ALT)
    const alt = escoreTotal - (5 * a1);
    results.push({
      indexCode: 'ALT',
      rawScore: alt,
      qualitativeNote: alt < 0 ? 'Curva de aprendizagem plana ou negativa' : undefined
    });

    // 3. Ganho de Aprendizagem (A5 - A1)
    const ganho = a5 - a1;
    results.push({
      indexCode: 'GANHO_APRENDIZAGEM',
      rawScore: ganho
    });

    // 4. Interferencia Proativa (A1 - B1)
    const intProativa = a1 - b1;
    results.push({
      indexCode: 'INTERFERENCIA_PROATIVA',
      rawScore: intProativa,
      qualitativeNote: intProativa > 2 ? 'Interferencia proativa significativa' : undefined
    });

    // 5. Interferencia Retroativa (A5 - A6)
    const intRetroativa = a5 - a6;
    results.push({
      indexCode: 'INTERFERENCIA_RETROATIVA',
      rawScore: intRetroativa,
      qualitativeNote: intRetroativa > 3 ? 'Interferencia retroativa significativa' : undefined
    });

    // 6. Velocidade de Esquecimento (A7/A6)
    const velEsquecimento = a6 > 0 ? a7 / a6 : 0;
    results.push({
      indexCode: 'VELOCIDADE_ESQUECIMENTO',
      rawScore: Math.round(velEsquecimento * 100) / 100,
      qualitativeNote: velEsquecimento < 0.8 ? 'Esquecimento rapido' : undefined
    });

    // 7. Taxa de Esquecimento (%)
    const taxaEsquecimento = a5 > 0 ? ((a5 - a7) / a5) * 100 : 0;
    results.push({
      indexCode: 'TAXA_ESQUECIMENTO',
      rawScore: Math.round(taxaEsquecimento),
      qualitativeNote: taxaEsquecimento > 30 ? 'Taxa de esquecimento elevada' : undefined
    });

    // 8. Reconhecimento (se disponivel)
    if (data.recognition) {
      const recScore = data.recognition.hits - data.recognition.falsePositives;
      results.push({
        indexCode: 'RECONHECIMENTO',
        rawScore: recScore,
        qualitativeNote: this.analyzeRecognition(data.recognition.hits, data.recognition.falsePositives, a7)
      });
    }

    // Analise qualitativa geral
    const qualitative = this.analyzeQualitative(data);
    results.push({
      indexCode: 'ANALISE_QUALITATIVA',
      rawScore: 0,
      qualitativeNote: qualitative
    });

    return results;
  }

  async applyNormativeData(
    rawResults: ScoringResult[],
    patient: PatientProfile
  ): Promise<ScoringResult[]> {
    const normalizedResults: ScoringResult[] = [];

    for (const result of rawResults) {
      // Indices qualitativos nao recebem normatizacao
      if (result.indexCode === 'ANALISE_QUALITATIVA') {
        normalizedResults.push(result);
        continue;
      }

      const code = result.subtestCode || result.indexCode;
      const normEntry = await this.getNormativeEntry(code!, result.rawScore, patient);

      if (normEntry) {
        const zScore = this.percentileToZScore(normEntry.percentile);
        normalizedResults.push({
          ...result,
          percentile: normEntry.percentile,
          zScore: Math.round(zScore * 100) / 100,
          tScore: Math.round(this.zScoreToTScore(zScore)),
          classification: this.classify(normEntry.percentile),
          normativeRef: `Norma ${patient.age} anos`
        });
      } else {
        normalizedResults.push(result);
      }
    }

    return normalizedResults;
  }

  private countCorrect(responses: string[], targetList: string[]): number {
    const normalizedTarget = targetList.map(w => this.normalize(w));
    const normalizedResponses = responses.map(w => this.normalize(w));

    return normalizedResponses.filter(r => normalizedTarget.includes(r)).length;
  }

  private normalize(word: string): string {
    return word
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '');
  }

  private analyzeRecognition(hits: number, falsePositives: number, a7: number): string {
    const notes: string[] = [];

    if (hits < a7) {
      notes.push('Reconhecimento inferior a evocacao - possivel problema de atencao');
    }

    if (falsePositives > 5) {
      notes.push('Alto numero de falsos positivos - possivel problema de discriminacao');
    }

    if (hits > a7 + 3) {
      notes.push('Reconhecimento superior a evocacao - sugere problema de recuperacao');
    }

    return notes.join('; ') || 'Padrao normal de reconhecimento';
  }

  private analyzeQualitative(data: RAVLTResponses): string {
    const notes: string[] = [];

    // Analise da curva de aprendizagem
    const trials = [data.A1, data.A2, data.A3, data.A4, data.A5];
    const scores = trials.map(t => this.countCorrect(t, LISTA_A));

    // Verificar plato
    const lastThree = scores.slice(2);
    if (Math.max(...lastThree) - Math.min(...lastThree) <= 1) {
      notes.push('Plato de aprendizagem nas ultimas tentativas');
    }

    // Efeito de primacia e recencia
    const primacyWords = LISTA_A.slice(0, 5);
    const recencyWords = LISTA_A.slice(-5);

    const allResponses = [...data.A1, ...data.A2, ...data.A3, ...data.A4, ...data.A5];
    const primacyCount = allResponses.filter(r =>
      primacyWords.map(w => this.normalize(w)).includes(this.normalize(r))
    ).length;
    const recencyCount = allResponses.filter(r =>
      recencyWords.map(w => this.normalize(w)).includes(this.normalize(r))
    ).length;

    if (primacyCount > recencyCount * 1.5) {
      notes.push('Efeito de primacia predominante');
    } else if (recencyCount > primacyCount * 1.5) {
      notes.push('Efeito de recencia predominante');
    }

    // Intrusoes
    const allUniqueResponses = [...new Set([
      ...data.A1, ...data.A2, ...data.A3, ...data.A4, ...data.A5,
      ...data.A6, ...data.A7
    ])];

    const normalizedA = LISTA_A.map(w => this.normalize(w));
    const normalizedB = LISTA_B.map(w => this.normalize(w));

    const intrusions = allUniqueResponses.filter(r => {
      const normalized = this.normalize(r);
      return !normalizedA.includes(normalized) && !normalizedB.includes(normalized);
    });

    if (intrusions.length > 3) {
      notes.push(`${intrusions.length} intrusoes detectadas`);
    }

    // Perseveracoes
    let totalPerseverations = 0;
    trials.forEach(trial => {
      const unique = new Set(trial.map(w => this.normalize(w)));
      totalPerseverations += trial.length - unique.size;
    });

    if (totalPerseverations > 5) {
      notes.push(`${totalPerseverations} perseveracoes`);
    }

    return notes.join('; ') || 'Perfil qualitativo dentro dos padroes esperados';
  }
}
