/*
  Warnings:

  - You are about to drop the column `fone` on the `Customer` table. All the data in the column will be lost.
  - You are about to drop the column `fone` on the `DeliveryMan` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "Customer" DROP COLUMN "fone",
ADD COLUMN     "telefone" TEXT;

-- AlterTable
ALTER TABLE "DeliveryMan" DROP COLUMN "fone",
ADD COLUMN     "telefone" TEXT;

-- AlterTable
ALTER TABLE "Store" ADD COLUMN     "address" TEXT,
ADD COLUMN     "email" TEXT,
ADD COLUMN     "telefone" TEXT;
