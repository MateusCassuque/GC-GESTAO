/*
  Warnings:

  - You are about to drop the column `images` on the `Product` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Lot" ADD COLUMN     "imageUrl" TEXT,
ADD COLUMN     "sallerPrice" DOUBLE PRECISION,
ADD COLUMN     "variante" JSONB;

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "desconto" DOUBLE PRECISION,
ADD COLUMN     "promocao" DOUBLE PRECISION;

-- AlterTable
ALTER TABLE "OrderItem" ADD COLUMN     "lotId" TEXT;

-- AlterTable
ALTER TABLE "Product" DROP COLUMN "images",
ADD COLUMN     "description" TEXT,
ALTER COLUMN "price" DROP NOT NULL;

-- CreateTable
CREATE TABLE "productImages" (
    "id" TEXT NOT NULL,
    "productid" TEXT NOT NULL,
    "url" TEXT NOT NULL,
    "position" INTEGER NOT NULL,

    CONSTRAINT "productImages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "productImages_productid_idx" ON "productImages"("productid");

-- CreateIndex
CREATE INDEX "OrderItem_lotId_idx" ON "OrderItem"("lotId");
