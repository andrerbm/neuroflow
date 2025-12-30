import prisma from '../config/database';
import { AppError } from '../middlewares/error.middleware';

export class TestService {
  async findAll() {
    return prisma.test.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
      select: {
        id: true,
        code: true,
        name: true,
        description: true,
        version: true,
        publisher: true,
        minAge: true,
        maxAge: true,
        estimatedTime: true,
      },
    });
  }

  async findByCode(code: string) {
    const test = await prisma.test.findUnique({
      where: { code },
      include: {
        subtests: {
          orderBy: { order: 'asc' },
          include: {
            items: {
              orderBy: { order: 'asc' },
            },
          },
        },
      },
    });

    if (!test) {
      throw new AppError('Teste nao encontrado', 404);
    }

    return test;
  }

  async getSubtests(code: string) {
    const test = await prisma.test.findUnique({
      where: { code },
    });

    if (!test) {
      throw new AppError('Teste nao encontrado', 404);
    }

    return prisma.subtest.findMany({
      where: { testId: test.id },
      orderBy: { order: 'asc' },
    });
  }

  async getItems(code: string, subtestCode?: string) {
    const test = await prisma.test.findUnique({
      where: { code },
    });

    if (!test) {
      throw new AppError('Teste nao encontrado', 404);
    }

    const where: any = {
      subtest: { testId: test.id },
    };

    if (subtestCode) {
      where.subtest.code = subtestCode;
    }

    return prisma.testItem.findMany({
      where,
      orderBy: { order: 'asc' },
      include: {
        subtest: {
          select: { code: true, name: true },
        },
      },
    });
  }

  async getNormativeTables(code: string) {
    const test = await prisma.test.findUnique({
      where: { code },
    });

    if (!test) {
      throw new AppError('Teste nao encontrado', 404);
    }

    return prisma.normativeTable.findMany({
      where: { testId: test.id },
      include: {
        subtest: {
          select: { code: true, name: true },
        },
        _count: {
          select: { entries: true },
        },
      },
    });
  }
}

export const testService = new TestService();
