import prisma from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { CreatePatientInput, UpdatePatientInput } from '../models/patient.model';

export class PatientService {
  async findAll(userId: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;

    const [patients, total] = await Promise.all([
      prisma.patient.findMany({
        where: { userId },
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          _count: {
            select: { assessments: true },
          },
        },
      }),
      prisma.patient.count({ where: { userId } }),
    ]);

    return {
      data: patients,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string, userId: string) {
    const patient = await prisma.patient.findFirst({
      where: { id, userId },
      include: {
        assessments: {
          orderBy: { createdAt: 'desc' },
          take: 10,
          include: {
            test: {
              select: { code: true, name: true },
            },
          },
        },
      },
    });

    if (!patient) {
      throw new AppError('Paciente nao encontrado', 404);
    }

    return patient;
  }

  async create(data: CreatePatientInput, userId: string) {
    const existingPatient = await prisma.patient.findUnique({
      where: { code: data.code },
    });

    if (existingPatient) {
      throw new AppError('Codigo de paciente ja existe', 409);
    }

    return prisma.patient.create({
      data: {
        ...data,
        userId,
      },
    });
  }

  async update(id: string, data: UpdatePatientInput, userId: string) {
    const patient = await prisma.patient.findFirst({
      where: { id, userId },
    });

    if (!patient) {
      throw new AppError('Paciente nao encontrado', 404);
    }

    if (data.code && data.code !== patient.code) {
      const existingCode = await prisma.patient.findUnique({
        where: { code: data.code },
      });

      if (existingCode) {
        throw new AppError('Codigo de paciente ja existe', 409);
      }
    }

    return prisma.patient.update({
      where: { id },
      data,
    });
  }

  async delete(id: string, userId: string) {
    const patient = await prisma.patient.findFirst({
      where: { id, userId },
    });

    if (!patient) {
      throw new AppError('Paciente nao encontrado', 404);
    }

    await prisma.patient.delete({ where: { id } });

    return { message: 'Paciente removido com sucesso' };
  }

  async getAssessments(patientId: string, userId: string) {
    const patient = await prisma.patient.findFirst({
      where: { id: patientId, userId },
    });

    if (!patient) {
      throw new AppError('Paciente nao encontrado', 404);
    }

    return prisma.assessment.findMany({
      where: { patientId },
      orderBy: { createdAt: 'desc' },
      include: {
        test: {
          select: { code: true, name: true },
        },
        results: true,
      },
    });
  }
}

export const patientService = new PatientService();
