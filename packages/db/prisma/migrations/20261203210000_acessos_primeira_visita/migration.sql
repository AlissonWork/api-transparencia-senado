-- AlterTable
ALTER TABLE "acessos" ADD COLUMN     "primeira_visita" BOOLEAN NOT NULL DEFAULT false;

-- Até aqui o portal só registrava a primeira visita de cada navegador,
-- então todas as linhas que já existem são primeiras visitas.
UPDATE "acessos" SET "primeira_visita" = true;
