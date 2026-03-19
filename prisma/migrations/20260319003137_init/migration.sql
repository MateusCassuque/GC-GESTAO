-- AlterTable
ALTER TABLE "Expense" ADD COLUMN     "accountFromid" TEXT;

-- CreateIndex
CREATE INDEX "Expense_accountFromid_idx" ON "Expense"("accountFromid");
