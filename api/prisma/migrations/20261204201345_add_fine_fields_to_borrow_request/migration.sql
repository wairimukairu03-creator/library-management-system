-- AlterTable
ALTER TABLE "BorrowRequest" ADD COLUMN     "dueDate" TIMESTAMP(3),
ADD COLUMN     "fineAmount" DOUBLE PRECISION NOT NULL DEFAULT 0,
ADD COLUMN     "returnedAt" TIMESTAMP(3);
