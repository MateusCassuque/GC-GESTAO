-- AlterTable
ALTER TABLE "Plan" ADD COLUMN     "comissao" DOUBLE PRECISION DEFAULT 1.1,
ADD COLUMN     "cta" TEXT,
ADD COLUMN     "desc" TEXT,
ADD COLUMN     "highlight" BOOLEAN DEFAULT false;
