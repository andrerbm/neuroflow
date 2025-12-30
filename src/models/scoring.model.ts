import { z } from 'zod';

export const scoringRequestSchema = z.object({
  params: z.object({
    assessmentId: z.string(),
  }),
});

export const bpaResponseSchema = z.object({
  subtest: z.enum(['AC', 'AA', 'AD']),
  acertos: z.number().int().min(0),
  erros: z.number().int().min(0),
  omissoes: z.number().int().min(0),
});

export const ravltResponseSchema = z.object({
  A1: z.array(z.string()),
  A2: z.array(z.string()),
  A3: z.array(z.string()),
  A4: z.array(z.string()),
  A5: z.array(z.string()),
  B1: z.array(z.string()),
  A6: z.array(z.string()),
  A7: z.array(z.string()),
  recognition: z.object({
    hits: z.number().int().min(0),
    falsePositives: z.number().int().min(0),
  }).optional(),
});

export const bfpResponseSchema = z.object({
  items: z.record(z.number().int().min(1).max(7)),
});

export type BPAResponse = z.infer<typeof bpaResponseSchema>;
export type RAVLTResponse = z.infer<typeof ravltResponseSchema>;
export type BFPResponse = z.infer<typeof bfpResponseSchema>;
