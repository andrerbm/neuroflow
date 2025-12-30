import prisma from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { CreateAssessmentInput, UpdateAssessmentInput, SubmitResponsesInput } from '../models/assessment.model';

export class AssessmentService {
  async findAll(userId: string, page = 1, limit = 20, status?: string) {
    const skip = (page - 1) * limit;

    const where: any = { userId };
    if (status) {
      where.status = status;
    }

    const [assessments, total] = await Promise.all([
      prisma.assessment.findMany({
        where,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
        include: {
          patient: {
            select: { id: true, code: true, name: true },
          },
          test: {
            select: { code: true, name: true },
          },
        },
      }),
      prisma.assessment.count({ where }),
    ]);

    return {
      data: assessments,
      pagination: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  async findById(id: string, userId: string) {
    const assessment = await prisma.assessment.findFirst({
      where: { id, userId },
      include: {
        patient: true,
        test: true,
        responses: {
          orderBy: { createdAt: 'asc' },
        },
        results: true,
        reports: true,
      },
    });

    if (!assessment) {
      throw new AppError('Avaliacao nao encontrada', 404);
    }

    return assessment;
  }

  async create(data: CreateAssessmentInput, userId: string) {
    // Verificar se o paciente existe e pertence ao usuario
    const patient = await prisma.patient.findFirst({
      where: { id: data.patientId, userId },
    });

    if (!patient) {
      throw new AppError('Paciente nao encontrado', 404);
    }

    // Verificar se o teste existe
    const test = await prisma.test.findUnique({
      where: { code: data.testCode },
    });

    if (!test) {
      throw new AppError('Teste nao encontrado', 404);
    }

    // Verificar idade do paciente
    const age = this.calculateAge(patient.birthDate);
    if (age < test.minAge || age > test.maxAge) {
      throw new AppError(
        `Idade do paciente (${age}) fora da faixa permitida para este teste (${test.minAge}-${test.maxAge})`,
        400
      );
    }

    return prisma.assessment.create({
      data: {
        patientId: data.patientId,
        testId: test.id,
        userId,
        referralReason: data.referralReason,
        notes: data.notes,
        status: 'PENDING',
      },
      include: {
        patient: {
          select: { id: true, code: true, name: true },
        },
        test: {
          select: { code: true, name: true },
        },
      },
    });
  }

  async update(id: string, data: UpdateAssessmentInput, userId: string) {
    const assessment = await prisma.assessment.findFirst({
      where: { id, userId },
    });

    if (!assessment) {
      throw new AppError('Avaliacao nao encontrada', 404);
    }

    const updateData: any = { ...data };

    if (data.status === 'IN_PROGRESS' && !assessment.startedAt) {
      updateData.startedAt = new Date();
    }

    if (data.status === 'COMPLETED' && !assessment.completedAt) {
      updateData.completedAt = new Date();
    }

    return prisma.assessment.update({
      where: { id },
      data: updateData,
      include: {
        patient: {
          select: { id: true, code: true, name: true },
        },
        test: {
          select: { code: true, name: true },
        },
      },
    });
  }

  async submitResponses(id: string, data: SubmitResponsesInput, userId: string) {
    const assessment = await prisma.assessment.findFirst({
      where: { id, userId },
    });

    if (!assessment) {
      throw new AppError('Avaliacao nao encontrada', 404);
    }

    // Criar respostas em batch (metadata convertido para JSON string para SQLite)
    await prisma.response.createMany({
      data: data.responses.map(response => ({
        itemCode: response.itemCode,
        value: response.value,
        rawValue: response.rawValue,
        responseTime: response.responseTime,
        sequence: response.sequence,
        metadata: response.metadata ? JSON.stringify(response.metadata) : null,
        assessmentId: id,
      })),
    });

    // Atualizar status se necessario
    if (assessment.status === 'PENDING') {
      await prisma.assessment.update({
        where: { id },
        data: {
          status: 'IN_PROGRESS',
          startedAt: new Date(),
        },
      });
    }

    return this.findById(id, userId);
  }

  async getResponses(id: string, userId: string) {
    const assessment = await prisma.assessment.findFirst({
      where: { id, userId },
    });

    if (!assessment) {
      throw new AppError('Avaliacao nao encontrada', 404);
    }

    return prisma.response.findMany({
      where: { assessmentId: id },
      orderBy: { createdAt: 'asc' },
    });
  }

  async delete(id: string, userId: string) {
    const assessment = await prisma.assessment.findFirst({
      where: { id, userId },
    });

    if (!assessment) {
      throw new AppError('Avaliacao nao encontrada', 404);
    }

    // Deletar em cascata
    await prisma.$transaction([
      prisma.response.deleteMany({ where: { assessmentId: id } }),
      prisma.result.deleteMany({ where: { assessmentId: id } }),
      prisma.report.deleteMany({ where: { assessmentId: id } }),
      prisma.assessment.delete({ where: { id } }),
    ]);

    return { message: 'Avaliacao removida com sucesso' };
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

export const assessmentService = new AssessmentService();
