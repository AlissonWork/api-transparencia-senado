-- CreateTable
CREATE TABLE "acessos" (
    "id" SERIAL NOT NULL,
    "origem" TEXT NOT NULL,
    "criado_em" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "acessos_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "acessos_origem_idx" ON "acessos"("origem");
