-- AlterTable
ALTER TABLE "Delivery" ADD COLUMN     "storeid" TEXT;

-- CreateIndex
CREATE INDEX "Delivery_storeid_idx" ON "Delivery"("storeid");
