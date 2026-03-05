-- CreateEnum
CREATE TYPE "DeliveryStockStatus" AS ENUM ('ATIVO', 'ESGOTADO', 'DEVOLVIDO');

-- AlterEnum
-- This migration adds more than one value to an enum.
-- With PostgreSQL versions 11 and earlier, this is not possible
-- in a single migration. This can be worked around by creating
-- multiple migrations, each migration adding only one value to
-- the enum.


ALTER TYPE "StockHistoryReason" ADD VALUE 'DELIVERY_ASSIGN';
ALTER TYPE "StockHistoryReason" ADD VALUE 'DELIVERY_TRANSFER';
ALTER TYPE "StockHistoryReason" ADD VALUE 'DELIVERY_RETURN';

-- CreateTable
CREATE TABLE "DeliveryStock" (
    "id" TEXT NOT NULL,
    "deliveryManId" TEXT NOT NULL,
    "productId" TEXT NOT NULL,
    "lotId" TEXT,
    "quantitySold" INTEGER NOT NULL DEFAULT 0,
    "quantityAssigned" INTEGER NOT NULL,
    "quantityRemaining" INTEGER NOT NULL DEFAULT 0,
    "quantityReturned" INTEGER NOT NULL DEFAULT 0,
    "unitCost" DOUBLE PRECISION NOT NULL,
    "salePrice" DOUBLE PRECISION,
    "status" "DeliveryStockStatus" NOT NULL DEFAULT 'ATIVO',
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "DeliveryStock_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "DeliveryStock_deliveryManId_idx" ON "DeliveryStock"("deliveryManId");

-- CreateIndex
CREATE INDEX "DeliveryStock_productId_idx" ON "DeliveryStock"("productId");

-- CreateIndex
CREATE INDEX "DeliveryStock_lotId_idx" ON "DeliveryStock"("lotId");
