-- AlterTable
ALTER TABLE "FinancialAccount" ADD COLUMN     "storeId" TEXT;

-- CreateIndex
CREATE INDEX "FinancialAccount_storeId_idx" ON "FinancialAccount"("storeId");
