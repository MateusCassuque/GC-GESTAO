/*
  Warnings:

  - You are about to drop the column `address` on the `Customer` table. All the data in the column will be lost.
  - You are about to drop the column `telefone` on the `Customer` table. All the data in the column will be lost.
  - You are about to drop the column `address` on the `DeliveryMan` table. All the data in the column will be lost.
  - You are about to drop the column `telefone` on the `DeliveryMan` table. All the data in the column will be lost.

*/
-- AlterEnum
ALTER TYPE "PaymentMethod" ADD VALUE 'CASHE';

-- AlterTable
ALTER TABLE "Customer" DROP COLUMN "address",
DROP COLUMN "telefone";

-- AlterTable
ALTER TABLE "DeliveryMan" DROP COLUMN "address",
DROP COLUMN "telefone";

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "color" TEXT,
ADD COLUMN     "middleStock" INTEGER NOT NULL DEFAULT 2,
ADD COLUMN     "size" TEXT,
ADD COLUMN     "slowStock" INTEGER NOT NULL DEFAULT 1,
ADD COLUMN     "type" TEXT;

-- AlterTable
ALTER TABLE "User" ADD COLUMN     "address" TEXT,
ADD COLUMN     "telefone" TEXT;
