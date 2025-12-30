-- CreateTable
CREATE TABLE "User" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "email" TEXT NOT NULL,
    "passwordHash" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "crp" TEXT,
    "role" TEXT NOT NULL DEFAULT 'PSYCHOLOGIST',
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL
);

-- CreateTable
CREATE TABLE "Patient" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "name" TEXT,
    "birthDate" DATETIME NOT NULL,
    "gender" TEXT NOT NULL,
    "educationYears" INTEGER NOT NULL,
    "educationLevel" TEXT NOT NULL,
    "handedness" TEXT NOT NULL DEFAULT 'RIGHT',
    "region" TEXT,
    "notes" TEXT,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    "userId" TEXT NOT NULL,
    CONSTRAINT "Patient_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Test" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "version" TEXT NOT NULL,
    "publisher" TEXT NOT NULL,
    "minAge" INTEGER NOT NULL,
    "maxAge" INTEGER NOT NULL,
    "estimatedTime" INTEGER NOT NULL,
    "isActive" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- CreateTable
CREATE TABLE "Subtest" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "description" TEXT,
    "maxScore" REAL,
    "order" INTEGER NOT NULL,
    "testId" TEXT NOT NULL,
    CONSTRAINT "Subtest_testId_fkey" FOREIGN KEY ("testId") REFERENCES "Test" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "TestItem" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "code" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "isReversed" BOOLEAN NOT NULL DEFAULT false,
    "options" TEXT,
    "order" INTEGER NOT NULL,
    "subtestId" TEXT NOT NULL,
    CONSTRAINT "TestItem_subtestId_fkey" FOREIGN KEY ("subtestId") REFERENCES "Subtest" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "NormativeTable" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "version" TEXT NOT NULL,
    "publicationYear" INTEGER NOT NULL,
    "sampleSize" INTEGER NOT NULL,
    "region" TEXT,
    "testId" TEXT NOT NULL,
    "subtestId" TEXT,
    CONSTRAINT "NormativeTable_testId_fkey" FOREIGN KEY ("testId") REFERENCES "Test" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "NormativeTable_subtestId_fkey" FOREIGN KEY ("subtestId") REFERENCES "Subtest" ("id") ON DELETE SET NULL ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "NormativeEntry" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "ageMin" INTEGER,
    "ageMax" INTEGER,
    "gender" TEXT,
    "educationMin" INTEGER,
    "educationMax" INTEGER,
    "rawScore" REAL NOT NULL,
    "percentile" REAL NOT NULL,
    "zScore" REAL,
    "tScore" REAL,
    "classification" TEXT,
    "normativeTableId" TEXT NOT NULL,
    CONSTRAINT "NormativeEntry_normativeTableId_fkey" FOREIGN KEY ("normativeTableId") REFERENCES "NormativeTable" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Assessment" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "status" TEXT NOT NULL DEFAULT 'PENDING',
    "startedAt" DATETIME,
    "completedAt" DATETIME,
    "notes" TEXT,
    "referralReason" TEXT,
    "patientId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "testId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" DATETIME NOT NULL,
    CONSTRAINT "Assessment_patientId_fkey" FOREIGN KEY ("patientId") REFERENCES "Patient" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Assessment_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User" ("id") ON DELETE RESTRICT ON UPDATE CASCADE,
    CONSTRAINT "Assessment_testId_fkey" FOREIGN KEY ("testId") REFERENCES "Test" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Response" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "itemCode" TEXT NOT NULL,
    "value" TEXT NOT NULL,
    "rawValue" REAL,
    "responseTime" INTEGER,
    "sequence" INTEGER,
    "metadata" TEXT,
    "assessmentId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Response_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Result" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "subtestCode" TEXT,
    "factorCode" TEXT,
    "facetCode" TEXT,
    "indexCode" TEXT,
    "rawScore" REAL NOT NULL,
    "percentile" REAL,
    "zScore" REAL,
    "tScore" REAL,
    "scaledScore" REAL,
    "classification" TEXT,
    "qualitativeNote" TEXT,
    "normativeRef" TEXT,
    "assessmentId" TEXT NOT NULL,
    "createdAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT "Result_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateTable
CREATE TABLE "Report" (
    "id" TEXT NOT NULL PRIMARY KEY,
    "type" TEXT NOT NULL,
    "format" TEXT NOT NULL DEFAULT 'PDF',
    "content" TEXT,
    "filePath" TEXT,
    "generatedAt" DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "assessmentId" TEXT NOT NULL,
    CONSTRAINT "Report_assessmentId_fkey" FOREIGN KEY ("assessmentId") REFERENCES "Assessment" ("id") ON DELETE RESTRICT ON UPDATE CASCADE
);

-- CreateIndex
CREATE UNIQUE INDEX "User_email_key" ON "User"("email");

-- CreateIndex
CREATE UNIQUE INDEX "Patient_code_key" ON "Patient"("code");

-- CreateIndex
CREATE INDEX "Patient_userId_idx" ON "Patient"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "Test_code_key" ON "Test"("code");

-- CreateIndex
CREATE UNIQUE INDEX "Subtest_testId_code_key" ON "Subtest"("testId", "code");

-- CreateIndex
CREATE UNIQUE INDEX "TestItem_subtestId_code_key" ON "TestItem"("subtestId", "code");

-- CreateIndex
CREATE INDEX "NormativeTable_testId_subtestId_idx" ON "NormativeTable"("testId", "subtestId");

-- CreateIndex
CREATE INDEX "NormativeEntry_normativeTableId_ageMin_ageMax_gender_idx" ON "NormativeEntry"("normativeTableId", "ageMin", "ageMax", "gender");

-- CreateIndex
CREATE INDEX "Assessment_patientId_testId_idx" ON "Assessment"("patientId", "testId");

-- CreateIndex
CREATE INDEX "Assessment_userId_idx" ON "Assessment"("userId");

-- CreateIndex
CREATE INDEX "Response_assessmentId_itemCode_idx" ON "Response"("assessmentId", "itemCode");

-- CreateIndex
CREATE INDEX "Result_assessmentId_idx" ON "Result"("assessmentId");

-- CreateIndex
CREATE INDEX "Report_assessmentId_idx" ON "Report"("assessmentId");
