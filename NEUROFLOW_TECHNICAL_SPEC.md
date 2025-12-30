# NEUROFLOW - Especificação Técnica
## Sistema de Avaliação Neuropsicológica Automatizada

---

# PARTE 1: RESUMO TÉCNICO DOS TESTES

## 1.1 BFP - Bateria Fatorial de Personalidade

### Estrutura do Teste
| Componente | Detalhes |
|------------|----------|
| **Total de itens** | 126 itens |
| **Escala de resposta** | Likert 1-7 |
| **Tempo médio** | 20-30 minutos |
| **Faixa etária** | Adolescentes e adultos |

### Dimensões e Facetas (Big Five)

```
NEUROTICISMO (N)
├── N1 - Vulnerabilidade
├── N2 - Instabilidade Emocional
├── N3 - Passividade
└── N4 - Depressão

EXTROVERSÃO (E)
├── E1 - Comunicação
├── E2 - Altivez
├── E3 - Dinamismo
└── E4 - Interação Social

SOCIALIZAÇÃO (S)
├── S1 - Amabilidade
├── S2 - Pró-sociabilidade
└── S3 - Confiança

REALIZAÇÃO (R)
├── R1 - Competência
├── R2 - Ponderação
└── R3 - Empenho

ABERTURA (A)
├── A1 - Interesse por novas ideias
├── A2 - Liberalismo
└── A3 - Busca por novidades
```

### Critérios de Correção

1. **Itens invertidos**: Alguns itens requerem inversão (7→1, 6→2, etc.)
2. **Escore Bruto**: Soma dos itens de cada faceta/fator
3. **Conversão**: Escore bruto → Percentil (Tabelas 45-59 do manual)

### Tabelas Normativas
- **Tabelas disponíveis**: Por população geral, masculina e feminina
- **Páginas do manual**: 107-121

### Classificação de Percentis
```javascript
const BFP_CLASSIFICATION = {
  MUITO_BAIXO: { min: 0, max: 14 },
  BAIXO: { min: 15, max: 29 },
  MEDIO: { min: 30, max: 70 },
  ALTO: { min: 71, max: 85 },
  MUITO_ALTO: { min: 86, max: 100 }
};
```

---

## 1.2 BPA - Bateria Psicológica para Avaliação da Atenção

### Estrutura do Teste
| Componente | Detalhes |
|------------|----------|
| **Subtestes** | 3 (AC, AA, AD) |
| **Faixa etária** | 6 a 82 anos |
| **Aplicação** | Individual ou coletiva |
| **Amostra normativa** | 155.000+ participantes |

### Subtestes e Tempos

```
ATENÇÃO CONCENTRADA (AC)
├── Tempo: 2 minutos
├── Tarefa: Identificar estímulos-alvo entre distratores
└── Medidas: Acertos, Erros, Omissões

ATENÇÃO ALTERNADA (AA)
├── Tempo: 2 min 30 seg
├── Tarefa: Alternar entre diferentes critérios de busca
└── Medidas: Acertos, Erros, Omissões

ATENÇÃO DIVIDIDA (AD)
├── Tempo: 4 minutos
├── Tarefa: Processar múltiplos estímulos simultaneamente
└── Medidas: Acertos, Erros, Omissões
```

### Fórmulas de Correção

```javascript
// Cálculo do Resultado Bruto por subteste
const calcularResultadoBruto = (acertos, erros, omissoes) => {
  return acertos - erros - omissoes;
};

// Resultado pode ser negativo em casos de muitos erros

// Capacidade Geral de Atenção
const calcularCapacidadeGeral = (resultadoAC, resultadoAA, resultadoAD) => {
  return resultadoAC + resultadoAA + resultadoAD;
};
```

### Variáveis Normativas
- **Faixa etária**: Estratificada (6-10, 11-14, 15-19, 20-29, 30-39, 40-49, 50-59, 60-69, 70-82)
- **Escolaridade**: Não alfabetizado, Fundamental, Médio, Superior
- **Região**: Sudeste, Norte, outras

---

## 1.3 NEUPSILIN - Instrumento de Avaliação Neuropsicológica Breve

### Estrutura do Teste
| Componente | Detalhes |
|------------|----------|
| **Total de subtestes** | 32 |
| **Funções avaliadas** | 8 |
| **Tempo médio** | 30-50 minutos |
| **Aplicação** | Individual |

### Funções e Subtestes

```
1. ORIENTAÇÃO TÊMPORO-ESPACIAL
   └── Subtestes: Tempo, Espaço

2. ATENÇÃO
   └── Subtestes: Contagem inversa, Repetição de sequência de dígitos

3. PERCEPÇÃO
   ├── Visual
   └── Reconhecimento de faces

4. MEMÓRIA
   ├── Memória de Trabalho
   │   ├── Ordenamento ascendente de dígitos
   │   └── Span auditivo de palavras em sentenças
   ├── Memória Verbal
   │   ├── Evocação imediata
   │   ├── Evocação tardia
   │   └── Reconhecimento
   ├── Memória Semântica
   └── Memória Visual de curto prazo
   └── Memória Prospectiva

5. HABILIDADES ARITMÉTICAS
   └── Cálculos

6. LINGUAGEM
   ├── Oral
   │   ├── Nomeação
   │   ├── Repetição
   │   ├── Linguagem automática
   │   ├── Compreensão oral
   │   └── Processamento de inferências
   └── Escrita
       ├── Leitura em voz alta
       ├── Compreensão escrita
       ├── Escrita espontânea
       ├── Escrita copiada
       └── Escrita ditada

7. PRAXIAS
   ├── Ideomotora
   ├── Construtiva
   └── Reflexiva

8. FUNÇÕES EXECUTIVAS
   ├── Resolução de problemas
   └── Fluência verbal
```

### Sistema de Pontuação

```javascript
// Cada subteste tem pontuação específica
// Exemplo de estrutura
const NEUPSILIN_SUBTESTS = {
  orientacao_tempo: { maxScore: 4, type: 'discrete' },
  orientacao_espaco: { maxScore: 4, type: 'discrete' },
  atencao_contagem: { maxScore: 20, type: 'continuous' },
  // ... demais subtestes
};

// Perfil neuropsicológico: comparação com normas por idade/escolaridade
```

### Variáveis Normativas
- **Idade**: Estratificada por décadas
- **Escolaridade**: Anos de estudo (1-4, 5-8, 9-11, 12+)

---

## 1.4 RAVLT - Rey Auditory Verbal Learning Test

### Estrutura do Teste
| Componente | Detalhes |
|------------|----------|
| **Lista A** | 15 substantivos (dissílabos) |
| **Lista B** | 15 substantivos (distratora) |
| **Tentativas** | A1-A5, B1, A6, A7 |
| **Faixa etária** | 6 a 92 anos |

### Protocolo de Aplicação

```
FASE 1 - APRENDIZAGEM (A1-A5)
├── A1: Primeira apresentação da Lista A
├── A2: Segunda apresentação
├── A3: Terceira apresentação
├── A4: Quarta apresentação
└── A5: Quinta apresentação

FASE 2 - INTERFERÊNCIA
└── B1: Apresentação única da Lista B (distratora)

FASE 3 - EVOCAÇÃO IMEDIATA
└── A6: Evocação da Lista A sem nova apresentação

FASE 4 - EVOCAÇÃO TARDIA (após 20-30 min)
└── A7: Evocação da Lista A

FASE 5 - RECONHECIMENTO
└── Lista com palavras de A + B + distratores semânticos/fonológicos
```

### Índices e Fórmulas

```javascript
const RAVLT_INDICES = {
  // Escore Total de Aprendizagem
  escoreTotal: (a1, a2, a3, a4, a5) => a1 + a2 + a3 + a4 + a5,

  // Aprendizagem ao Longo das Tentativas (ALT)
  aprendizagem: (a1, a2, a3, a4, a5) => (a1 + a2 + a3 + a4 + a5) - (5 * a1),

  // Ganho de Aprendizagem
  ganho: (a1, a5) => a5 - a1,

  // Interferência Proativa
  interferenciaProativa: (a1, b1) => a1 - b1,

  // Interferência Retroativa
  interferenciaRetroativa: (a5, a6) => a5 - a6,

  // Velocidade de Esquecimento
  velocidadeEsquecimento: (a6, a7) => a7 / a6,

  // Taxa de Esquecimento
  taxaEsquecimento: (a5, a7) => ((a5 - a7) / a5) * 100,

  // Índice de Reconhecimento
  reconhecimento: (acertos, falsosPositivos) => acertos - falsosPositivos
};
```

### Análise Qualitativa

```javascript
const RAVLT_QUALITATIVE = {
  // Curva de Aprendizagem
  curvaAprendizagem: (a1, a2, a3, a4, a5) => [a1, a2, a3, a4, a5],

  // Efeito Primazia (palavras do início da lista)
  efeitoPrimazia: (responses) => countPrimacyWords(responses),

  // Efeito Recência (palavras do final da lista)
  efeitoRecencia: (responses) => countRecencyWords(responses),

  // Intrusões (palavras não pertencentes às listas)
  intrusoes: (responses, listaA, listaB) => countIntrusions(responses, listaA, listaB),

  // Perseverações (repetições dentro da mesma tentativa)
  perseveracoes: (responses) => countPerseverations(responses)
};
```

### Variáveis Normativas
- **Idade**: Faixas de 6-7, 8-9, 10-12, 13-15, 16-19, 20-29, 30-39, 40-49, 50-59, 60-69, 70-79, 80+
- **Escolaridade**: Anos de estudo

---

# PARTE 2: ARQUITETURA PROPOSTA PARA NEUROFLOW

## 2.1 Stack Tecnológico

```
BACKEND
├── Runtime: Node.js 20 LTS
├── Framework: Express.js 4.x
├── ORM: Prisma 5.x
├── Database: PostgreSQL 15+
├── Validation: Zod
├── Authentication: JWT + bcrypt
├── Documentation: Swagger/OpenAPI
└── Testing: Vitest + Supertest

FRONTEND (futuro)
├── Framework: Next.js 14
├── UI: Tailwind CSS + shadcn/ui
└── State: Zustand

INFRASTRUCTURE
├── Container: Docker
├── CI/CD: GitHub Actions
└── Hosting: Railway/Render/AWS
```

## 2.2 Estrutura de Pastas (Arquitetura MVC)

```
neuroflow/
├── prisma/
│   ├── schema.prisma              # Schema do banco de dados
│   ├── migrations/                # Migrations do Prisma
│   └── seed.ts                    # Dados iniciais
│
├── src/
│   ├── index.ts                   # Entry point
│   ├── app.ts                     # Express app setup
│   │
│   ├── config/                    # Configuracoes
│   │   ├── database.ts            # Conexao Prisma
│   │   ├── env.ts                 # Validacao de env vars
│   │   └── constants.ts           # Constantes do sistema
│   │
│   ├── models/                    # Schemas de validacao (Zod)
│   │   ├── auth.model.ts
│   │   ├── patient.model.ts
│   │   ├── assessment.model.ts
│   │   └── scoring.model.ts
│   │
│   ├── controllers/               # Controllers (HTTP handlers)
│   │   ├── auth.controller.ts
│   │   ├── patient.controller.ts
│   │   ├── assessment.controller.ts
│   │   ├── test.controller.ts
│   │   ├── scoring.controller.ts
│   │   └── report.controller.ts
│   │
│   ├── services/                  # Business logic
│   │   ├── auth.service.ts
│   │   ├── patient.service.ts
│   │   ├── assessment.service.ts
│   │   ├── test.service.ts
│   │   └── scoring.service.ts
│   │
│   ├── routes/                    # Definicao de rotas
│   │   ├── auth.routes.ts
│   │   ├── patient.routes.ts
│   │   ├── assessment.routes.ts
│   │   ├── test.routes.ts
│   │   ├── scoring.routes.ts
│   │   └── report.routes.ts
│   │
│   ├── middlewares/               # Middlewares Express
│   │   ├── auth.middleware.ts     # JWT authentication
│   │   ├── error.middleware.ts    # Error handling
│   │   └── validation.middleware.ts
│   │
│   ├── scoring-engines/           # Engines de correcao
│   │   ├── base.engine.ts         # Classe base abstrata
│   │   ├── bpa.engine.ts          # Engine BPA
│   │   ├── ravlt.engine.ts        # Engine RAVLT
│   │   ├── bfp.engine.ts          # Engine BFP (a implementar)
│   │   └── neupsilin.engine.ts    # Engine NEUPSILIN (a implementar)
│   │
│   ├── normative-data/            # Tabelas normativas
│   │   ├── bfp/
│   │   ├── bpa/
│   │   ├── neupsilin/
│   │   └── ravlt/
│   │
│   ├── utils/                     # Utilitarios
│   │   └── statistics.ts          # Funcoes estatisticas
│   │
│   └── types/                     # Type definitions
│       └── express.d.ts
│
├── tests/
│   ├── unit/
│   ├── integration/
│   └── fixtures/
│
├── docker-compose.yml
├── package.json
├── tsconfig.json
├── .env.example
└── .gitignore
```

## 2.3 Schema do Banco de Dados (Prisma)

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================
// USUÁRIOS E AUTENTICAÇÃO
// ============================================

model User {
  id            String    @id @default(cuid())
  email         String    @unique
  passwordHash  String
  name          String
  crp           String?   // Registro no Conselho Regional de Psicologia
  role          UserRole  @default(PSYCHOLOGIST)
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  patients      Patient[]
  assessments   Assessment[]
}

enum UserRole {
  ADMIN
  PSYCHOLOGIST
  INTERN
}

// ============================================
// PACIENTES
// ============================================

model Patient {
  id            String    @id @default(cuid())
  code          String    @unique  // Código anônimo
  name          String?   // Opcional para LGPD
  birthDate     DateTime
  gender        Gender
  educationYears Int      // Anos de escolaridade
  educationLevel EducationLevel
  handedness    Handedness @default(RIGHT)
  region        String?   // Região geográfica
  notes         String?
  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  userId        String
  user          User      @relation(fields: [userId], references: [id])
  assessments   Assessment[]

  @@index([userId])
}

enum Gender {
  MALE
  FEMALE
  OTHER
}

enum EducationLevel {
  ILLITERATE
  ELEMENTARY_INCOMPLETE
  ELEMENTARY_COMPLETE
  HIGH_SCHOOL_INCOMPLETE
  HIGH_SCHOOL_COMPLETE
  HIGHER_INCOMPLETE
  HIGHER_COMPLETE
  POSTGRADUATE
}

enum Handedness {
  RIGHT
  LEFT
  AMBIDEXTROUS
}

// ============================================
// TESTES DISPONÍVEIS
// ============================================

model Test {
  id            String    @id @default(cuid())
  code          String    @unique  // BFP, BPA, NEUPSILIN, RAVLT
  name          String
  description   String?
  version       String
  publisher     String
  minAge        Int
  maxAge        Int
  estimatedTime Int       // Em minutos
  isActive      Boolean   @default(true)
  createdAt     DateTime  @default(now())

  subtests      Subtest[]
  assessments   Assessment[]
  normativeTables NormativeTable[]
}

model Subtest {
  id            String    @id @default(cuid())
  code          String
  name          String
  description   String?
  maxScore      Float?
  order         Int

  testId        String
  test          Test      @relation(fields: [testId], references: [id])

  items         TestItem[]
  normativeTables NormativeTable[]

  @@unique([testId, code])
}

model TestItem {
  id            String    @id @default(cuid())
  code          String
  content       String
  isReversed    Boolean   @default(false)  // Para itens invertidos
  options       Json?     // Opções de resposta em JSON
  order         Int

  subtestId     String
  subtest       Subtest   @relation(fields: [subtestId], references: [id])

  @@unique([subtestId, code])
}

// ============================================
// TABELAS NORMATIVAS
// ============================================

model NormativeTable {
  id              String    @id @default(cuid())
  version         String    // Versão das normas
  publicationYear Int
  sampleSize      Int       // N da amostra
  region          String?   // Região específica ou "NATIONAL"

  testId          String
  test            Test      @relation(fields: [testId], references: [id])

  subtestId       String?
  subtest         Subtest?  @relation(fields: [subtestId], references: [id])

  entries         NormativeEntry[]

  @@index([testId, subtestId])
}

model NormativeEntry {
  id              String    @id @default(cuid())

  // Variáveis de estratificação
  ageMin          Int?
  ageMax          Int?
  gender          Gender?
  educationMin    Int?      // Anos de escolaridade mínimo
  educationMax    Int?      // Anos de escolaridade máximo

  // Valores normativos
  rawScore        Float
  percentile      Float
  zScore          Float?
  tScore          Float?
  classification  String?

  normativeTableId String
  normativeTable   NormativeTable @relation(fields: [normativeTableId], references: [id])

  @@index([normativeTableId, ageMin, ageMax, gender])
}

// ============================================
// AVALIAÇÕES E RESULTADOS
// ============================================

model Assessment {
  id            String    @id @default(cuid())
  status        AssessmentStatus @default(PENDING)
  startedAt     DateTime?
  completedAt   DateTime?
  notes         String?
  referralReason String?  // Motivo do encaminhamento

  patientId     String
  patient       Patient   @relation(fields: [patientId], references: [id])

  userId        String
  user          User      @relation(fields: [userId], references: [id])

  testId        String
  test          Test      @relation(fields: [testId], references: [id])

  responses     Response[]
  results       Result[]
  reports       Report[]

  createdAt     DateTime  @default(now())
  updatedAt     DateTime  @updatedAt

  @@index([patientId, testId])
  @@index([userId])
}

enum AssessmentStatus {
  PENDING
  IN_PROGRESS
  COMPLETED
  SCORED
  REPORTED
}

model Response {
  id            String    @id @default(cuid())
  itemCode      String
  value         String    // Resposta do paciente
  rawValue      Float?    // Valor numérico
  responseTime  Int?      // Tempo de resposta em ms
  sequence      Int?      // Para testes sequenciais como RAVLT
  metadata      Json?     // Dados adicionais (erros, omissões, etc.)

  assessmentId  String
  assessment    Assessment @relation(fields: [assessmentId], references: [id])

  createdAt     DateTime  @default(now())

  @@index([assessmentId, itemCode])
}

model Result {
  id              String    @id @default(cuid())

  // Identificação
  subtestCode     String?
  factorCode      String?   // Para testes com fatores (BFP)
  facetCode       String?   // Para subfatores
  indexCode       String?   // Para índices calculados (RAVLT)

  // Escores
  rawScore        Float
  percentile      Float?
  zScore          Float?
  tScore          Float?
  scaledScore     Float?    // Escore escalonado

  // Classificação
  classification  String?
  qualitativeNote String?

  // Referência normativa usada
  normativeRef    String?

  assessmentId    String
  assessment      Assessment @relation(fields: [assessmentId], references: [id])

  createdAt       DateTime  @default(now())

  @@index([assessmentId])
}

// ============================================
// RELATÓRIOS
// ============================================

model Report {
  id            String    @id @default(cuid())
  type          ReportType
  format        ReportFormat @default(PDF)
  content       Json?     // Conteúdo estruturado
  filePath      String?   // Caminho do arquivo gerado
  generatedAt   DateTime  @default(now())

  assessmentId  String
  assessment    Assessment @relation(fields: [assessmentId], references: [id])

  @@index([assessmentId])
}

enum ReportType {
  SCORING_SUMMARY
  FULL_REPORT
  COMPARATIVE
  PROGRESS
}

enum ReportFormat {
  PDF
  JSON
  HTML
}
```

## 2.4 Endpoints da API

### Autenticação
```
POST   /api/auth/register     # Registrar novo usuário
POST   /api/auth/login        # Login
POST   /api/auth/refresh      # Refresh token
POST   /api/auth/logout       # Logout
GET    /api/auth/me           # Perfil do usuário
```

### Pacientes
```
GET    /api/patients                  # Listar pacientes
POST   /api/patients                  # Criar paciente
GET    /api/patients/:id              # Detalhes do paciente
PUT    /api/patients/:id              # Atualizar paciente
DELETE /api/patients/:id              # Remover paciente
GET    /api/patients/:id/assessments  # Avaliações do paciente
```

### Testes
```
GET    /api/tests                     # Listar testes disponíveis
GET    /api/tests/:code               # Detalhes do teste
GET    /api/tests/:code/subtests      # Subtestes
GET    /api/tests/:code/items         # Itens do teste
GET    /api/tests/:code/normative     # Tabelas normativas
```

### Avaliações
```
GET    /api/assessments               # Listar avaliações
POST   /api/assessments               # Iniciar nova avaliação
GET    /api/assessments/:id           # Detalhes da avaliação
PUT    /api/assessments/:id           # Atualizar avaliação
DELETE /api/assessments/:id           # Cancelar avaliação

POST   /api/assessments/:id/responses # Registrar respostas
GET    /api/assessments/:id/responses # Obter respostas
```

### Scoring (Correção)
```
POST   /api/scoring/:assessmentId             # Executar correção completa
POST   /api/scoring/:assessmentId/calculate   # Calcular escores brutos
POST   /api/scoring/:assessmentId/normalize   # Aplicar normas
GET    /api/scoring/:assessmentId/results     # Obter resultados
```

### Relatórios
```
POST   /api/reports/:assessmentId/generate    # Gerar relatório
GET    /api/reports/:assessmentId             # Listar relatórios
GET    /api/reports/:assessmentId/:reportId   # Download do relatório
```

## 2.5 Fluxo de Correção Automatizada

```
┌─────────────────────────────────────────────────────────────────────┐
│                    FLUXO DE CORREÇÃO NEUROFLOW                       │
└─────────────────────────────────────────────────────────────────────┘

1. ENTRADA DE DADOS
   ┌──────────────┐     ┌──────────────┐     ┌──────────────┐
   │   Respostas  │────▶│  Validação   │────▶│ Armazenamento│
   │   do Paciente│     │  (Zod Schema)│     │  (Responses) │
   └──────────────┘     └──────────────┘     └──────────────┘
                                                    │
                                                    ▼
2. SELEÇÃO DO ENGINE
   ┌──────────────────────────────────────────────────────────────┐
   │                    ScoringEngineFactory                       │
   │  ┌─────────┐  ┌─────────┐  ┌───────────┐  ┌─────────┐       │
   │  │   BFP   │  │   BPA   │  │ NEUPSILIN │  │  RAVLT  │       │
   │  │ Engine  │  │ Engine  │  │  Engine   │  │ Engine  │       │
   │  └─────────┘  └─────────┘  └───────────┘  └─────────┘       │
   └──────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
3. CÁLCULO DE ESCORES BRUTOS
   ┌──────────────────────────────────────────────────────────────┐
   │  • Somatório por subteste/fator/faceta                       │
   │  • Aplicação de itens invertidos                             │
   │  • Cálculo de índices derivados                              │
   │  • Registro de erros, omissões, intrusões                    │
   └──────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
4. SELEÇÃO DE TABELA NORMATIVA
   ┌──────────────────────────────────────────────────────────────┐
   │  Variáveis do Paciente:                                       │
   │  ┌─────────┐  ┌─────────────┐  ┌─────────┐  ┌─────────┐     │
   │  │  Idade  │  │ Escolaridade│  │  Gênero │  │ Região  │     │
   │  └─────────┘  └─────────────┘  └─────────┘  └─────────┘     │
   │                                                               │
   │  SELECT * FROM normative_entries                              │
   │  WHERE age BETWEEN ageMin AND ageMax                          │
   │    AND (gender = patient.gender OR gender IS NULL)            │
   │    AND education BETWEEN educationMin AND educationMax        │
   └──────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
5. CONVERSÃO PARA ESCORES PADRONIZADOS
   ┌──────────────────────────────────────────────────────────────┐
   │                                                               │
   │  Raw Score ──▶ Percentil ──▶ Z-Score ──▶ T-Score             │
   │       │                                                       │
   │       │   Interpolação linear para valores intermediários     │
   │       │                                                       │
   │       │   percentile = interpolate(rawScore, normTable)       │
   │       │   zScore = percentileToZ(percentile)                  │
   │       │   tScore = (zScore * 10) + 50                         │
   │       │                                                       │
   └──────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
6. CLASSIFICAÇÃO
   ┌──────────────────────────────────────────────────────────────┐
   │  ┌────────────────┬────────────────┬────────────────────┐    │
   │  │   Percentil    │   Classificação │      Descrição     │    │
   │  ├────────────────┼────────────────┼────────────────────┤    │
   │  │    ≤ 2         │ Muito Inferior │ Déficit grave      │    │
   │  │    3 - 8       │ Inferior       │ Déficit moderado   │    │
   │  │    9 - 24      │ Médio Inferior │ Abaixo da média    │    │
   │  │   25 - 74      │ Médio          │ Dentro da média    │    │
   │  │   75 - 90      │ Médio Superior │ Acima da média     │    │
   │  │   91 - 97      │ Superior       │ Alto               │    │
   │  │   ≥ 98         │ Muito Superior │ Muito alto         │    │
   │  └────────────────┴────────────────┴────────────────────┘    │
   └──────────────────────────────────────────────────────────────┘
                                    │
                                    ▼
7. GERAÇÃO DE RESULTADOS
   ┌──────────────────────────────────────────────────────────────┐
   │  {                                                            │
   │    "assessmentId": "...",                                     │
   │    "testCode": "BPA",                                         │
   │    "patient": { "age": 35, "education": 12 },                 │
   │    "results": [                                               │
   │      {                                                        │
   │        "subtestCode": "AC",                                   │
   │        "rawScore": 87,                                        │
   │        "percentile": 65,                                      │
   │        "zScore": 0.39,                                        │
   │        "classification": "Médio"                              │
   │      },                                                       │
   │      // ... outros subtestes                                  │
   │    ],                                                         │
   │    "summary": { ... },                                        │
   │    "qualitativeAnalysis": { ... }                             │
   │  }                                                            │
   └──────────────────────────────────────────────────────────────┘
```

---

# PARTE 3: ROADMAP DE IMPLEMENTAÇÃO

## 3.1 Priorização dos Testes

| Prioridade | Teste | Justificativa | Complexidade |
|------------|-------|---------------|--------------|
| 1 | **BPA** | Correção mais simples (acertos-erros), normas bem documentadas | Baixa |
| 2 | **RAVLT** | Amplamente utilizado, fórmulas bem definidas | Média |
| 3 | **BFP** | Muitos itens mas correção sistemática | Média |
| 4 | **NEUPSILIN** | 32 subtestes, maior complexidade | Alta |

## 3.2 Fases do Projeto

### FASE 1: Fundação (Semana 1-2)
- [ ] Setup do projeto (Node.js, TypeScript, Express)
- [ ] Configuração do Prisma + PostgreSQL
- [ ] Autenticação JWT
- [ ] CRUD de Pacientes
- [ ] Estrutura base dos módulos

### FASE 2: Engine BPA (Semana 3-4)
- [ ] Modelo de dados do BPA
- [ ] Engine de scoring BPA
- [ ] Tabelas normativas BPA
- [ ] Endpoints de avaliação
- [ ] Testes unitários

### FASE 3: Engine RAVLT (Semana 5-6)
- [ ] Modelo de dados RAVLT
- [ ] Engine de scoring RAVLT
- [ ] Cálculo de todos os índices
- [ ] Análise qualitativa
- [ ] Tabelas normativas

### FASE 4: Engine BFP (Semana 7-8)
- [ ] Modelo de dados BFP (126 itens)
- [ ] Mapeamento de itens invertidos
- [ ] Engine de scoring por fator/faceta
- [ ] Tabelas normativas

### FASE 5: Engine NEUPSILIN (Semana 9-10)
- [ ] Modelo de dados NEUPSILIN (32 subtestes)
- [ ] Engine de scoring por função
- [ ] Perfil neuropsicológico
- [ ] Tabelas normativas

### FASE 6: Relatórios (Semana 11-12)
- [ ] Templates de relatório por teste
- [ ] Geração de PDF
- [ ] Gráficos de perfil
- [ ] Exportação de dados

## 3.3 Exemplos de Código (Arquitetura MVC)

### src/app.ts
```typescript
import express from 'express';
import cors from 'cors';
import { errorMiddleware } from './middlewares/error.middleware';

// Routes
import authRoutes from './routes/auth.routes';
import patientRoutes from './routes/patient.routes';
import testRoutes from './routes/test.routes';
import assessmentRoutes from './routes/assessment.routes';
import scoringRoutes from './routes/scoring.routes';
import reportRoutes from './routes/report.routes';

const app = express();

app.use(cors());
app.use(express.json());

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/patients', patientRoutes);
app.use('/api/tests', testRoutes);
app.use('/api/assessments', assessmentRoutes);
app.use('/api/scoring', scoringRoutes);
app.use('/api/reports', reportRoutes);

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Error handling
app.use(errorMiddleware);

export default app;
```

### src/models/patient.model.ts (Validacao Zod)
```typescript
import { z } from 'zod';

export const genderEnum = z.enum(['MALE', 'FEMALE', 'OTHER']);
export const educationLevelEnum = z.enum([
  'ILLITERATE', 'ELEMENTARY_INCOMPLETE', 'ELEMENTARY_COMPLETE',
  'HIGH_SCHOOL_INCOMPLETE', 'HIGH_SCHOOL_COMPLETE',
  'HIGHER_INCOMPLETE', 'HIGHER_COMPLETE', 'POSTGRADUATE'
]);

export const createPatientSchema = z.object({
  body: z.object({
    code: z.string().min(1, 'Codigo obrigatorio'),
    name: z.string().optional(),
    birthDate: z.string().transform(str => new Date(str)),
    gender: genderEnum,
    educationYears: z.number().int().min(0).max(25),
    educationLevel: educationLevelEnum,
    handedness: z.enum(['RIGHT', 'LEFT', 'AMBIDEXTROUS']).optional(),
    region: z.string().optional(),
  }),
});

export type CreatePatientInput = z.infer<typeof createPatientSchema>['body'];
```

### src/controllers/patient.controller.ts
```typescript
import { Request, Response, NextFunction } from 'express';
import { patientService } from '../services/patient.service';

export class PatientController {
  async index(req: Request, res: Response, next: NextFunction) {
    try {
      const page = parseInt(req.query.page as string) || 1;
      const limit = parseInt(req.query.limit as string) || 20;
      const result = await patientService.findAll(req.user!.userId, page, limit);
      return res.json(result);
    } catch (error) {
      next(error);
    }
  }

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const patient = await patientService.create(req.body, req.user!.userId);
      return res.status(201).json(patient);
    } catch (error) {
      next(error);
    }
  }
}

export const patientController = new PatientController();
```

### src/services/patient.service.ts
```typescript
import prisma from '../config/database';
import { AppError } from '../middlewares/error.middleware';
import { CreatePatientInput } from '../models/patient.model';

export class PatientService {
  async findAll(userId: string, page = 1, limit = 20) {
    const skip = (page - 1) * limit;
    const [patients, total] = await Promise.all([
      prisma.patient.findMany({ where: { userId }, skip, take: limit }),
      prisma.patient.count({ where: { userId } }),
    ]);
    return { data: patients, pagination: { page, limit, total } };
  }

  async create(data: CreatePatientInput, userId: string) {
    const existing = await prisma.patient.findUnique({ where: { code: data.code } });
    if (existing) throw new AppError('Codigo ja existe', 409);
    return prisma.patient.create({ data: { ...data, userId } });
  }
}

export const patientService = new PatientService();
```

### src/routes/patient.routes.ts
```typescript
import { Router } from 'express';
import { patientController } from '../controllers/patient.controller';
import { authMiddleware } from '../middlewares/auth.middleware';
import { validateRequest } from '../middlewares/validation.middleware';
import { createPatientSchema } from '../models/patient.model';

const router = Router();

router.use(authMiddleware);
router.get('/', patientController.index);
router.post('/', validateRequest(createPatientSchema), patientController.create);

export default router;
```

### src/middlewares/auth.middleware.ts
```typescript
import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from './error.middleware';

export interface JwtPayload {
  userId: string;
  email: string;
  role: string;
}

declare global {
  namespace Express {
    interface Request { user?: JwtPayload; }
  }
}

export function authMiddleware(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader) throw new AppError('No token provided', 401);

  const [scheme, token] = authHeader.split(' ');
  if (!/^Bearer$/i.test(scheme)) throw new AppError('Token malformatted', 401);

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as JwtPayload;
    req.user = decoded;
    return next();
  } catch {
    throw new AppError('Invalid token', 401);
  }
}
```

### src/scoring-engines/base.engine.ts
```typescript
import { PrismaClient } from '@prisma/client';

export interface ScoringResult {
  subtestCode?: string;
  factorCode?: string;
  facetCode?: string;
  indexCode?: string;
  rawScore: number;
  percentile?: number;
  zScore?: number;
  tScore?: number;
  classification?: string;
  qualitativeNote?: string;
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
    if (percentile <= 24) return 'Médio Inferior';
    if (percentile <= 74) return 'Médio';
    if (percentile <= 90) return 'Médio Superior';
    if (percentile <= 97) return 'Superior';
    return 'Muito Superior';
  }

  protected percentileToZScore(percentile: number): number {
    // Aproximação usando função inversa da distribuição normal
    const p = percentile / 100;
    if (p <= 0) return -4;
    if (p >= 1) return 4;

    // Aproximação de Abramowitz and Stegun
    const a1 = -3.969683028665376e1;
    const a2 = 2.209460984245205e2;
    const a3 = -2.759285104469687e2;
    const a4 = 1.383577518672690e2;
    const a5 = -3.066479806614716e1;
    const a6 = 2.506628277459239e0;

    const b1 = -5.447609879822406e1;
    const b2 = 1.615858368580409e2;
    const b3 = -1.556989798598866e2;
    const b4 = 6.680131188771972e1;
    const b5 = -1.328068155288572e1;

    const c1 = -7.784894002430293e-3;
    const c2 = -3.223964580411365e-1;
    const c3 = -2.400758277161838e0;
    const c4 = -2.549732539343734e0;
    const c5 = 4.374664141464968e0;
    const c6 = 2.938163982698783e0;

    const d1 = 7.784695709041462e-3;
    const d2 = 3.224671290700398e-1;
    const d3 = 2.445134137142996e0;
    const d4 = 3.754408661907416e0;

    const pLow = 0.02425;
    const pHigh = 1 - pLow;

    let q: number, r: number;

    if (p < pLow) {
      q = Math.sqrt(-2 * Math.log(p));
      return (((((c1*q+c2)*q+c3)*q+c4)*q+c5)*q+c6) /
             ((((d1*q+d2)*q+d3)*q+d4)*q+1);
    } else if (p <= pHigh) {
      q = p - 0.5;
      r = q * q;
      return (((((a1*r+a2)*r+a3)*r+a4)*r+a5)*r+a6)*q /
             (((((b1*r+b2)*r+b3)*r+b4)*r+b5)*r+1);
    } else {
      q = Math.sqrt(-2 * Math.log(1 - p));
      return -(((((c1*q+c2)*q+c3)*q+c4)*q+c5)*q+c6) /
              ((((d1*q+d2)*q+d3)*q+d4)*q+1);
    }
  }

  protected zScoreToTScore(zScore: number): number {
    return (zScore * 10) + 50;
  }
}
```

### src/scoring-engines/bpa.engine.ts
```typescript
import { PrismaClient } from '@prisma/client';
import { BaseScoringEngine, ScoringResult, PatientProfile } from './base.engine';

interface BPAResponse {
  subtest: 'AC' | 'AA' | 'AD';
  acertos: number;
  erros: number;
  omissoes: number;
}

export class BPAScoringEngine extends BaseScoringEngine {
  constructor(prisma: PrismaClient) {
    super(prisma, 'BPA');
  }

  calculateRawScores(responses: Map<string, BPAResponse>): ScoringResult[] {
    const results: ScoringResult[] = [];

    // Calcular resultado de cada subteste
    for (const [subtestCode, response] of responses) {
      const rawScore = response.acertos - response.erros - response.omissoes;

      results.push({
        subtestCode,
        rawScore,
        qualitativeNote: this.analyzePerformance(response)
      });
    }

    // Calcular Capacidade Geral de Atenção
    const totalRaw = results.reduce((sum, r) => sum + r.rawScore, 0);
    results.push({
      indexCode: 'CAPACIDADE_GERAL',
      rawScore: totalRaw
    });

    return results;
  }

  async applyNormativeData(
    rawResults: ScoringResult[],
    patient: PatientProfile
  ): Promise<ScoringResult[]> {
    const normalizedResults: ScoringResult[] = [];

    for (const result of rawResults) {
      const code = result.subtestCode || result.indexCode;

      // Buscar entrada normativa mais próxima
      const normEntry = await this.findNormativeEntry(
        code!,
        result.rawScore,
        patient
      );

      if (normEntry) {
        const zScore = this.percentileToZScore(normEntry.percentile);

        normalizedResults.push({
          ...result,
          percentile: normEntry.percentile,
          zScore,
          tScore: this.zScoreToTScore(zScore),
          classification: this.classify(normEntry.percentile)
        });
      } else {
        // Sem norma disponível, mantém apenas escore bruto
        normalizedResults.push({
          ...result,
          qualitativeNote: (result.qualitativeNote || '') +
            ' [Norma não disponível para este perfil]'
        });
      }
    }

    return normalizedResults;
  }

  private async findNormativeEntry(
    code: string,
    rawScore: number,
    patient: PatientProfile
  ) {
    // Busca por interpolação quando valor exato não existe
    const entries = await this.prisma.normativeEntry.findMany({
      where: {
        normativeTable: {
          test: { code: this.testCode }
        },
        ageMin: { lte: patient.age },
        ageMax: { gte: patient.age },
        OR: [
          { gender: patient.gender },
          { gender: null }
        ]
      },
      orderBy: { rawScore: 'asc' }
    });

    if (entries.length === 0) return null;

    // Encontrar entradas para interpolação
    let lower = entries[0];
    let upper = entries[entries.length - 1];

    for (const entry of entries) {
      if (entry.rawScore <= rawScore) lower = entry;
      if (entry.rawScore >= rawScore && entry.rawScore < upper.rawScore) {
        upper = entry;
        break;
      }
    }

    // Interpolação linear
    if (lower.rawScore === upper.rawScore) {
      return lower;
    }

    const ratio = (rawScore - lower.rawScore) / (upper.rawScore - lower.rawScore);
    const interpolatedPercentile = lower.percentile + ratio * (upper.percentile - lower.percentile);

    return {
      ...lower,
      percentile: Math.round(interpolatedPercentile)
    };
  }

  private analyzePerformance(response: BPAResponse): string {
    const notes: string[] = [];

    const totalRespostas = response.acertos + response.erros + response.omissoes;
    const taxaErro = totalRespostas > 0 ? (response.erros / totalRespostas) * 100 : 0;
    const taxaOmissao = totalRespostas > 0 ? (response.omissoes / totalRespostas) * 100 : 0;

    if (taxaErro > 20) {
      notes.push('Alta taxa de erros - possível impulsividade');
    }

    if (taxaOmissao > 30) {
      notes.push('Alta taxa de omissões - possível lentidão ou desatenção');
    }

    return notes.join('; ');
  }
}
```

### src/scoring-engines/ravlt.engine.ts
```typescript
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

const LISTA_A = [
  'tambor', 'cortina', 'sino', 'café', 'escola',
  'pai', 'lua', 'jardim', 'chapéu', 'camponês',
  'nariz', 'peru', 'cor', 'casa', 'rio'
];

const LISTA_B = [
  'mesa', 'pastor', 'ave', 'sapato', 'forno',
  'montanha', 'óculos', 'toalha', 'nuvem', 'barco',
  'cordeiro', 'arma', 'lápis', 'igreja', 'peixe'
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
    ['A1', 'A2', 'A3', 'A4', 'A5', 'B1', 'A6', 'A7'].forEach((trial, i) => {
      const scores = [a1, a2, a3, a4, a5, b1, a6, a7];
      results.push({
        subtestCode: trial,
        rawScore: scores[i]
      });
    });

    // Índices calculados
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

    // 4. Interferência Proativa (A1 - B1)
    const intProativa = a1 - b1;
    results.push({
      indexCode: 'INTERFERENCIA_PROATIVA',
      rawScore: intProativa,
      qualitativeNote: intProativa > 2 ? 'Interferência proativa significativa' : undefined
    });

    // 5. Interferência Retroativa (A5 - A6)
    const intRetroativa = a5 - a6;
    results.push({
      indexCode: 'INTERFERENCIA_RETROATIVA',
      rawScore: intRetroativa,
      qualitativeNote: intRetroativa > 3 ? 'Interferência retroativa significativa' : undefined
    });

    // 6. Velocidade de Esquecimento (A7/A6)
    const velEsquecimento = a6 > 0 ? a7 / a6 : 0;
    results.push({
      indexCode: 'VELOCIDADE_ESQUECIMENTO',
      rawScore: Math.round(velEsquecimento * 100) / 100,
      qualitativeNote: velEsquecimento < 0.8 ? 'Esquecimento rápido' : undefined
    });

    // 7. Taxa de Esquecimento (%)
    const taxaEsquecimento = a5 > 0 ? ((a5 - a7) / a5) * 100 : 0;
    results.push({
      indexCode: 'TAXA_ESQUECIMENTO',
      rawScore: Math.round(taxaEsquecimento),
      qualitativeNote: taxaEsquecimento > 30 ? 'Taxa de esquecimento elevada' : undefined
    });

    // 8. Reconhecimento (se disponível)
    if (data.recognition) {
      const recScore = data.recognition.hits - data.recognition.falsePositives;
      results.push({
        indexCode: 'RECONHECIMENTO',
        rawScore: recScore,
        qualitativeNote: this.analyzeRecognition(data.recognition.hits, data.recognition.falsePositives, a7)
      });
    }

    // Análise qualitativa geral
    const qualitative = this.analyzeQualitative(data, LISTA_A, LISTA_B);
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
      // Índices qualitativos não recebem normatização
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
          zScore,
          tScore: this.zScoreToTScore(zScore),
          classification: this.classify(normEntry.percentile)
        });
      } else {
        normalizedResults.push(result);
      }
    }

    return normalizedResults;
  }

  private countCorrect(responses: string[], targetList: string[]): number {
    const normalizedTarget = targetList.map(w => w.toLowerCase().trim());
    const normalizedResponses = responses.map(w => w.toLowerCase().trim());

    return normalizedResponses.filter(r => normalizedTarget.includes(r)).length;
  }

  private analyzeRecognition(hits: number, falsePositives: number, a7: number): string {
    const notes: string[] = [];

    // Discriminabilidade
    if (hits < a7) {
      notes.push('Reconhecimento inferior à evocação - possível problema de atenção durante reconhecimento');
    }

    if (falsePositives > 5) {
      notes.push('Alto número de falsos positivos - possível problema de discriminação ou tendência liberal');
    }

    if (hits > a7 + 3) {
      notes.push('Reconhecimento superior à evocação - sugere problema de recuperação mais que de armazenamento');
    }

    return notes.join('; ') || 'Padrão normal de reconhecimento';
  }

  private analyzeQualitative(
    data: RAVLTResponses,
    listaA: string[],
    listaB: string[]
  ): string {
    const notes: string[] = [];

    // Análise da curva de aprendizagem
    const trials = [data.A1, data.A2, data.A3, data.A4, data.A5];
    const scores = trials.map(t => this.countCorrect(t, listaA));

    // Verificar platô
    const lastThree = scores.slice(2);
    if (Math.max(...lastThree) - Math.min(...lastThree) <= 1) {
      notes.push('Platô de aprendizagem nas últimas tentativas');
    }

    // Efeito de primazia e recência
    const primacyWords = listaA.slice(0, 5);
    const recencyWords = listaA.slice(-5);

    const allResponses = [...data.A1, ...data.A2, ...data.A3, ...data.A4, ...data.A5];
    const primacyCount = allResponses.filter(r =>
      primacyWords.map(w => w.toLowerCase()).includes(r.toLowerCase())
    ).length;
    const recencyCount = allResponses.filter(r =>
      recencyWords.map(w => w.toLowerCase()).includes(r.toLowerCase())
    ).length;

    if (primacyCount > recencyCount * 1.5) {
      notes.push('Efeito de primazia predominante');
    } else if (recencyCount > primacyCount * 1.5) {
      notes.push('Efeito de recência predominante');
    }

    // Intrusões
    const allUniqueResponses = [...new Set([
      ...data.A1, ...data.A2, ...data.A3, ...data.A4, ...data.A5,
      ...data.A6, ...data.A7
    ])];
    const intrusions = allUniqueResponses.filter(r =>
      !listaA.map(w => w.toLowerCase()).includes(r.toLowerCase()) &&
      !listaB.map(w => w.toLowerCase()).includes(r.toLowerCase())
    );

    if (intrusions.length > 3) {
      notes.push(`${intrusions.length} intrusões detectadas - possível confabulação ou monitoramento deficiente`);
    }

    // Perseverações (repetições dentro da mesma tentativa)
    let totalPerseverations = 0;
    trials.forEach(trial => {
      const unique = new Set(trial.map(w => w.toLowerCase()));
      totalPerseverations += trial.length - unique.size;
    });

    if (totalPerseverations > 5) {
      notes.push(`${totalPerseverations} perseverações - possível dificuldade de monitoramento`);
    }

    return notes.join('; ') || 'Perfil qualitativo dentro dos padrões esperados';
  }
}
```

### src/utils/statistics.ts
```typescript
/**
 * Utilitários estatísticos para cálculos psicométricos
 */

/**
 * Calcula a média de um array de números
 */
export function mean(values: number[]): number {
  if (values.length === 0) return 0;
  return values.reduce((sum, val) => sum + val, 0) / values.length;
}

/**
 * Calcula o desvio padrão
 */
export function standardDeviation(values: number[], population = true): number {
  if (values.length === 0) return 0;

  const avg = mean(values);
  const squareDiffs = values.map(value => Math.pow(value - avg, 2));
  const avgSquareDiff = mean(squareDiffs);

  // Usar n-1 para amostra, n para população
  const divisor = population ? values.length : values.length - 1;

  return Math.sqrt(squareDiffs.reduce((a, b) => a + b, 0) / divisor);
}

/**
 * Calcula o percentil de um valor em um array
 */
export function calculatePercentile(value: number, sortedValues: number[]): number {
  if (sortedValues.length === 0) return 0;

  let count = 0;
  for (const v of sortedValues) {
    if (v < value) count++;
    else break;
  }

  return (count / sortedValues.length) * 100;
}

/**
 * Encontra o valor correspondente a um determinado percentil
 */
export function getValueAtPercentile(percentile: number, sortedValues: number[]): number {
  if (sortedValues.length === 0) return 0;

  const index = (percentile / 100) * (sortedValues.length - 1);
  const lower = Math.floor(index);
  const upper = Math.ceil(index);

  if (lower === upper) {
    return sortedValues[lower];
  }

  // Interpolação linear
  const fraction = index - lower;
  return sortedValues[lower] + fraction * (sortedValues[upper] - sortedValues[lower]);
}

/**
 * Converte escore bruto para escore Z
 */
export function rawToZScore(rawScore: number, mean: number, sd: number): number {
  if (sd === 0) return 0;
  return (rawScore - mean) / sd;
}

/**
 * Converte escore Z para T-score
 */
export function zToTScore(zScore: number): number {
  return (zScore * 10) + 50;
}

/**
 * Converte escore Z para escore escalonado (scaled score)
 * Média = 10, DP = 3
 */
export function zToScaledScore(zScore: number): number {
  return (zScore * 3) + 10;
}

/**
 * Interpolação linear entre dois pontos
 */
export function interpolate(
  x: number,
  x1: number,
  y1: number,
  x2: number,
  y2: number
): number {
  if (x1 === x2) return y1;
  return y1 + ((x - x1) * (y2 - y1)) / (x2 - x1);
}

/**
 * Calcula idade em anos a partir da data de nascimento
 */
export function calculateAge(birthDate: Date, referenceDate: Date = new Date()): number {
  let age = referenceDate.getFullYear() - birthDate.getFullYear();
  const monthDiff = referenceDate.getMonth() - birthDate.getMonth();

  if (monthDiff < 0 || (monthDiff === 0 && referenceDate.getDate() < birthDate.getDate())) {
    age--;
  }

  return age;
}
```

### .env.example
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/neuroflow?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-in-production"
JWT_EXPIRES_IN="7d"

# Server
PORT=3000
NODE_ENV=development

# CORS
CORS_ORIGIN="http://localhost:3001"
```

### docker-compose.yml
```yaml
version: '3.8'

services:
  db:
    image: postgres:15-alpine
    container_name: neuroflow-db
    environment:
      POSTGRES_USER: neuroflow
      POSTGRES_PASSWORD: neuroflow123
      POSTGRES_DB: neuroflow
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U neuroflow"]
      interval: 5s
      timeout: 5s
      retries: 5

  app:
    build: .
    container_name: neuroflow-api
    environment:
      DATABASE_URL: postgresql://neuroflow:neuroflow123@db:5432/neuroflow?schema=public
      JWT_SECRET: ${JWT_SECRET:-dev-secret-change-in-production}
      NODE_ENV: ${NODE_ENV:-development}
    ports:
      - "3000:3000"
    depends_on:
      db:
        condition: service_healthy
    volumes:
      - .:/app
      - /app/node_modules

volumes:
  postgres_data:
```

---

# PARTE 4: COMANDOS PARA INICIAR

```bash
# 1. Criar o projeto
mkdir neuroflow && cd neuroflow

# 2. Inicializar npm
npm init -y

# 3. Instalar dependências
npm install express @prisma/client bcryptjs cors dotenv jsonwebtoken zod
npm install -D typescript @types/node @types/express @types/bcryptjs @types/cors @types/jsonwebtoken prisma tsx vitest

# 4. Inicializar TypeScript
npx tsc --init

# 5. Inicializar Prisma
npx prisma init

# 6. Subir banco de dados
docker-compose up -d db

# 7. Executar migrations
npx prisma migrate dev --name init

# 8. Gerar Prisma Client
npx prisma generate

# 9. Popular dados iniciais
npm run db:seed

# 10. Iniciar servidor de desenvolvimento
npm run dev
```

---

# PARTE 5: PRÓXIMOS PASSOS

1. **Implementar autenticação completa** com refresh tokens
2. **Criar seed de tabelas normativas** (dados dos manuais)
3. **Desenvolver engines restantes** (BFP, NEUPSILIN)
4. **Adicionar testes unitários** para cada engine
5. **Implementar geração de relatórios** em PDF
6. **Criar frontend** com Next.js
7. **Adicionar validação SATEPSI** para compliance

---

**Documento gerado em:** 2025-12-30
**Versão:** 1.0.0
