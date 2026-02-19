/*
  Warnings:

  - You are about to drop the column `fone` on the `User` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[deliveryManId]` on the table `Delivery` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `updatedAt` to the `Delivery` table without a default value. This is not possible if the table is not empty.
  - Made the column `customerId` on table `Order` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Delivery" ADD COLUMN     "updatedAt" TIMESTAMP(3) NOT NULL;

-- AlterTable
ALTER TABLE "Notification" ADD COLUMN     "customersid" TEXT;

-- AlterTable
ALTER TABLE "Order" ALTER COLUMN "customerId" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" DROP COLUMN "fone";

-- CreateTable
CREATE TABLE "Customer" (
    "id" TEXT NOT NULL,
    "name" TEXT NOT NULL,
    "fone" TEXT,
    "address" TEXT,
    "storeId" TEXT NOT NULL,
    "userid" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Customer_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "DeliveryMan" (
    "id" TEXT NOT NULL,
    "fone" TEXT,
    "address" TEXT,
    "docType" TEXT,
    "docNumber" TEXT,
    "userid" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "storeId" TEXT,

    CONSTRAINT "DeliveryMan_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "Customer_userid_key" ON "Customer"("userid");

-- CreateIndex
CREATE INDEX "Customer_storeId_idx" ON "Customer"("storeId");

-- CreateIndex
CREATE INDEX "DeliveryMan_userid_idx" ON "DeliveryMan"("userid");

-- CreateIndex
CREATE INDEX "DeliveryMan_storeId_idx" ON "DeliveryMan"("storeId");

-- CreateIndex
CREATE UNIQUE INDEX "Delivery_deliveryManId_key" ON "Delivery"("deliveryManId");

-- CreateIndex
CREATE INDEX "Notification_customersid_idx" ON "Notification"("customersid");

-- CreateIndex
CREATE INDEX "Order_customerId_idx" ON "Order"("customerId");
