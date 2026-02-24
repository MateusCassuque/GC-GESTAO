/*
  Warnings:

  - Added the required column `name` to the `DeliveryMan` table without a default value. This is not possible if the table is not empty.

*/
-- CreateEnum
CREATE TYPE "TransactionState" AS ENUM ('PENDENTE', 'REALIZADA', 'CANCELADA');

-- AlterTable
ALTER TABLE "DeliveryMan" ADD COLUMN     "name" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Transaction" ADD COLUMN     "status" "TransactionState" NOT NULL DEFAULT 'PENDENTE';
