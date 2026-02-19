/*
  Warnings:

  - A unique constraint covering the columns `[userid]` on the table `DeliveryMan` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "DeliveryMan_userid_key" ON "DeliveryMan"("userid");
