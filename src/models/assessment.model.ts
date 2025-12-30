import { z } from 'zod';

export const createAssessmentSchema = z.object({
  body: z.object({
    patientId: z.string().min(1, 'ID do paciente obrigatorio'),
    testCode: z.string().min(1, 'Codigo do teste obrigatorio'),
    referralReason: z.string().optional(),
    notes: z.string().optional(),
  }),
});

export const updateAssessmentSchema = z.object({
  params: z.object({
    id: z.string(),
  }),
  body: z.object({
    status: z.enum(['PENDING', 'IN_PROGRESS', 'COMPLETED', 'SCORED', 'REPORTED']).optional(),
    notes: z.string().optional(),
    referralReason: z.string().optional(),
  }),
});

export const submitResponsesSchema = z.object({
  params: z.object({
    id: z.string(),
  }),
  body: z.object({
    responses: z.array(z.object({
      itemCode: z.string(),
      value: z.string(),
      rawValue: z.number().optional(),
      responseTime: z.number().optional(),
      sequence: z.number().optional(),
      metadata: z.record(z.any()).optional(),
    })),
  }),
});

export const assessmentIdSchema = z.object({
  params: z.object({
    id: z.string(),
  }),
});

export type CreateAssessmentInput = z.infer<typeof createAssessmentSchema>['body'];
export type UpdateAssessmentInput = z.infer<typeof updateAssessmentSchema>['body'];
export type SubmitResponsesInput = z.infer<typeof submitResponsesSchema>['body'];
