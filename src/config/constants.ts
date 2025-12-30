// Classificacao de percentis padrao
export const PERCENTILE_CLASSIFICATION = {
  MUITO_INFERIOR: { min: 0, max: 2, label: 'Muito Inferior' },
  INFERIOR: { min: 3, max: 8, label: 'Inferior' },
  MEDIO_INFERIOR: { min: 9, max: 24, label: 'Medio Inferior' },
  MEDIO: { min: 25, max: 74, label: 'Medio' },
  MEDIO_SUPERIOR: { min: 75, max: 90, label: 'Medio Superior' },
  SUPERIOR: { min: 91, max: 97, label: 'Superior' },
  MUITO_SUPERIOR: { min: 98, max: 100, label: 'Muito Superior' },
} as const;

// Classificacao BFP especifica
export const BFP_CLASSIFICATION = {
  MUITO_BAIXO: { min: 0, max: 14, label: 'Muito Baixo' },
  BAIXO: { min: 15, max: 29, label: 'Baixo' },
  MEDIO: { min: 30, max: 70, label: 'Medio' },
  ALTO: { min: 71, max: 85, label: 'Alto' },
  MUITO_ALTO: { min: 86, max: 100, label: 'Muito Alto' },
} as const;

// Codigos dos testes
export const TEST_CODES = {
  BFP: 'BFP',
  BPA: 'BPA',
  NEUPSILIN: 'NEUPSILIN',
  RAVLT: 'RAVLT',
} as const;

// Tempos de aplicacao BPA (em segundos)
export const BPA_TIMES = {
  AC: 120,  // 2 minutos
  AA: 150,  // 2 min 30 seg
  AD: 240,  // 4 minutos
} as const;
