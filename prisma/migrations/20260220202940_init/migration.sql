-- AlterTable
ALTER TABLE "Store" ADD COLUMN     "nif" TEXT;

-- CreateIndex
CREATE INDEX "Customer_userId_idx" ON "Customer"("userId");
