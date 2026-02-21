/*
  Warnings:

  - You are about to drop the column `userid` on the `Customer` table. All the data in the column will be lost.
  - You are about to drop the column `orderId` on the `Delivery` table. All the data in the column will be lost.
  - You are about to drop the column `docNumber` on the `DeliveryMan` table. All the data in the column will be lost.
  - You are about to drop the column `docType` on the `DeliveryMan` table. All the data in the column will be lost.
  - You are about to drop the column `storeId` on the `DeliveryMan` table. All the data in the column will be lost.
  - You are about to drop the column `userid` on the `DeliveryMan` table. All the data in the column will be lost.
  - You are about to drop the column `customersid` on the `Notification` table. All the data in the column will be lost.
  - You are about to drop the column `userid` on the `Notification` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[userId]` on the table `Customer` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[userId]` on the table `DeliveryMan` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `userId` to the `Customer` table without a default value. This is not possible if the table is not empty.
  - Added the required column `userId` to the `DeliveryMan` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Customer_userid_key";

-- DropIndex
DROP INDEX "Delivery_deliveryManId_key";

-- DropIndex
DROP INDEX "Delivery_orderId_key";

-- DropIndex
DROP INDEX "DeliveryMan_storeId_idx";

-- DropIndex
DROP INDEX "DeliveryMan_userid_idx";

-- DropIndex
DROP INDEX "DeliveryMan_userid_key";

-- DropIndex
DROP INDEX "Notification_customersid_idx";

-- DropIndex
DROP INDEX "Notification_userid_idx";

-- AlterTable
ALTER TABLE "Customer" DROP COLUMN "userid",
ADD COLUMN     "userId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Delivery" DROP COLUMN "orderId",
ADD COLUMN     "completedAt" TIMESTAMP(3),
ADD COLUMN     "orderIds" TEXT[],
ADD COLUMN     "route" JSONB,
ADD COLUMN     "startedAt" TIMESTAMP(3);

-- AlterTable
ALTER TABLE "DeliveryMan" DROP COLUMN "docNumber",
DROP COLUMN "docType",
DROP COLUMN "storeId",
DROP COLUMN "userid",
ADD COLUMN     "docInfo" JSONB,
ADD COLUMN     "userId" TEXT NOT NULL;

-- AlterTable
ALTER TABLE "Notification" DROP COLUMN "customersid",
DROP COLUMN "userid",
ADD COLUMN     "customerId" TEXT,
ADD COLUMN     "userId" TEXT;

-- AlterTable
ALTER TABLE "Order" ADD COLUMN     "deliveredAt" TIMESTAMP(3),
ADD COLUMN     "deliveryAddress" TEXT,
ADD COLUMN     "deliveryFee" DOUBLE PRECISION DEFAULT 0,
ADD COLUMN     "deliveryId" TEXT;

-- DropEnum
DROP TYPE "CreditType";

-- CreateIndex
CREATE UNIQUE INDEX "Customer_userId_key" ON "Customer"("userId");

-- CreateIndex
CREATE UNIQUE INDEX "DeliveryMan_userId_key" ON "DeliveryMan"("userId");

-- CreateIndex
CREATE INDEX "DeliveryMan_userId_idx" ON "DeliveryMan"("userId");

-- CreateIndex
CREATE INDEX "Notification_userId_idx" ON "Notification"("userId");

-- CreateIndex
CREATE INDEX "Order_deliveryId_idx" ON "Order"("deliveryId");
