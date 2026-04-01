-- AlterTable
ALTER TABLE "Payment" ADD COLUMN     "updatedAt" TIMESTAMP(3),
ADD COLUMN     "userid" TEXT;

-- CreateIndex
CREATE INDEX "Payment_userid_idx" ON "Payment"("userid");
