import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Criar usuario admin
  const adminPassword = await bcrypt.hash('admin123', 10);
  const admin = await prisma.user.upsert({
    where: { email: 'admin@neuroflow.com' },
    update: {},
    create: {
      email: 'admin@neuroflow.com',
      passwordHash: adminPassword,
      name: 'Administrador',
      role: 'ADMIN',
    },
  });
  console.log('Admin user created:', admin.email);

  // Criar testes
  const bpa = await prisma.test.upsert({
    where: { code: 'BPA' },
    update: {},
    create: {
      code: 'BPA',
      name: 'Bateria Psicologica para Avaliacao da Atencao',
      description: 'Avalia capacidade geral de atencao e tipos especificos: concentrada, dividida e alternada',
      version: '2.0',
      publisher: 'Vetor Editora',
      minAge: 6,
      maxAge: 82,
      estimatedTime: 10,
    },
  });

  const ravlt = await prisma.test.upsert({
    where: { code: 'RAVLT' },
    update: {},
    create: {
      code: 'RAVLT',
      name: 'Teste de Aprendizagem Auditivo-Verbal de Rey',
      description: 'Avalia memoria episodica verbal: codificacao, armazenamento e recuperacao',
      version: '1.0',
      publisher: 'Vetor Editora',
      minAge: 6,
      maxAge: 92,
      estimatedTime: 25,
    },
  });

  const bfp = await prisma.test.upsert({
    where: { code: 'BFP' },
    update: {},
    create: {
      code: 'BFP',
      name: 'Bateria Fatorial de Personalidade',
      description: 'Avalia personalidade baseado no modelo dos Cinco Grandes Fatores',
      version: '2.0',
      publisher: 'Casa do Psicologo/Pearson',
      minAge: 14,
      maxAge: 99,
      estimatedTime: 30,
    },
  });

  const neupsilin = await prisma.test.upsert({
    where: { code: 'NEUPSILIN' },
    update: {},
    create: {
      code: 'NEUPSILIN',
      name: 'Instrumento de Avaliacao Neuropsicologica Breve',
      description: 'Avaliacao breve de 8 funcoes neuropsicologicas atraves de 32 subtestes',
      version: '1.0',
      publisher: 'Vetor Editora',
      minAge: 12,
      maxAge: 90,
      estimatedTime: 45,
    },
  });

  console.log('Tests created:', bpa.code, ravlt.code, bfp.code, neupsilin.code);

  // Criar subtestes do BPA
  const bpaSubtests = [
    { code: 'AC', name: 'Atencao Concentrada', maxScore: 150, order: 1 },
    { code: 'AD', name: 'Atencao Dividida', maxScore: 150, order: 2 },
    { code: 'AA', name: 'Atencao Alternada', maxScore: 150, order: 3 },
  ];

  for (const subtest of bpaSubtests) {
    await prisma.subtest.upsert({
      where: { testId_code: { testId: bpa.id, code: subtest.code } },
      update: {},
      create: {
        ...subtest,
        testId: bpa.id,
      },
    });
  }
  console.log('BPA subtests created');

  // Criar subtestes do RAVLT
  const ravltSubtests = [
    { code: 'A1', name: 'Tentativa A1', maxScore: 15, order: 1 },
    { code: 'A2', name: 'Tentativa A2', maxScore: 15, order: 2 },
    { code: 'A3', name: 'Tentativa A3', maxScore: 15, order: 3 },
    { code: 'A4', name: 'Tentativa A4', maxScore: 15, order: 4 },
    { code: 'A5', name: 'Tentativa A5', maxScore: 15, order: 5 },
    { code: 'B1', name: 'Lista B', maxScore: 15, order: 6 },
    { code: 'A6', name: 'Evocacao Imediata', maxScore: 15, order: 7 },
    { code: 'A7', name: 'Evocacao Tardia', maxScore: 15, order: 8 },
    { code: 'REC', name: 'Reconhecimento', maxScore: 15, order: 9 },
  ];

  for (const subtest of ravltSubtests) {
    await prisma.subtest.upsert({
      where: { testId_code: { testId: ravlt.id, code: subtest.code } },
      update: {},
      create: {
        ...subtest,
        testId: ravlt.id,
      },
    });
  }
  console.log('RAVLT subtests created');

  // Criar tabela normativa exemplo para BPA
  const bpaNormTable = await prisma.normativeTable.create({
    data: {
      testId: bpa.id,
      version: '2.0',
      publicationYear: 2023,
      sampleSize: 155000,
      region: 'NATIONAL',
    },
  });

  // Adicionar algumas entradas normativas de exemplo
  const bpaNormEntries = [
    // Adultos 20-29 anos - Atencao Concentrada
    { ageMin: 20, ageMax: 29, rawScore: 60, percentile: 25, zScore: -0.67 },
    { ageMin: 20, ageMax: 29, rawScore: 80, percentile: 50, zScore: 0 },
    { ageMin: 20, ageMax: 29, rawScore: 100, percentile: 75, zScore: 0.67 },
    { ageMin: 20, ageMax: 29, rawScore: 120, percentile: 90, zScore: 1.28 },
    // Adultos 30-39 anos
    { ageMin: 30, ageMax: 39, rawScore: 55, percentile: 25, zScore: -0.67 },
    { ageMin: 30, ageMax: 39, rawScore: 75, percentile: 50, zScore: 0 },
    { ageMin: 30, ageMax: 39, rawScore: 95, percentile: 75, zScore: 0.67 },
    { ageMin: 30, ageMax: 39, rawScore: 115, percentile: 90, zScore: 1.28 },
  ];

  for (const entry of bpaNormEntries) {
    await prisma.normativeEntry.create({
      data: {
        ...entry,
        normativeTableId: bpaNormTable.id,
        tScore: (entry.zScore * 10) + 50,
        classification: getClassification(entry.percentile),
      },
    });
  }
  console.log('BPA normative entries created');

  console.log('Seeding completed!');
}

function getClassification(percentile: number): string {
  if (percentile <= 2) return 'Muito Inferior';
  if (percentile <= 8) return 'Inferior';
  if (percentile <= 24) return 'Medio Inferior';
  if (percentile <= 74) return 'Medio';
  if (percentile <= 90) return 'Medio Superior';
  if (percentile <= 97) return 'Superior';
  return 'Muito Superior';
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
