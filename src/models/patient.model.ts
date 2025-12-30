import { z } from 'zod';

export const genderEnum = z.enum(['MALE', 'FEMALE', 'OTHER']);
export const educationLevelEnum = z.enum([
  'ILLITERATE',
  'ELEMENTARY_INCOMPLETE',
  'ELEMENTARY_COMPLETE',
  'HIGH_SCHOOL_INCOMPLETE',
  'HIGH_SCHOOL_COMPLETE',
  'HIGHER_INCOMPLETE',
  'HIGHER_COMPLETE',
  'POSTGRADUATE'
]);
export const handednessEnum = z.enum(['RIGHT', 'LEFT', 'AMBIDEXTROUS']);

export const createPatientSchema = z.object({
  body: z.object({
    code: z.string().min(1, 'Codigo obrigatorio'),
    name: z.string().optional(),
    birthDate: z.string().transform(str => new Date(str)),
    gender: genderEnum,
    educationYears: z.number().int().min(0).max(25),
    educationLevel: educationLevelEnum,
    handedness: handednessEnum.optional().default('RIGHT'),
    region: z.string().optional(),
    notes: z.string().optional(),
  }),
});

export const updatePatientSchema = z.object({
  params: z.object({
    id: z.string(),
  }),
  body: z.object({
    code: z.string().min(1).optional(),
    name: z.string().optional(),
    birthDate: z.string().transform(str => new Date(str)).optional(),
    gender: genderEnum.optional(),
    educationYears: z.number().int().min(0).max(25).optional(),
    educationLevel: educationLevelEnum.optional(),
    handedness: handednessEnum.optional(),
    region: z.string().optional(),
    notes: z.string().optional(),
  }),
});

export const patientIdSchema = z.object({
  params: z.object({
    id: z.string(),
  }),
});

export type CreatePatientInput = z.infer<typeof createPatientSchema>['body'];
export type UpdatePatientInput = z.infer<typeof updatePatientSchema>['body'];
