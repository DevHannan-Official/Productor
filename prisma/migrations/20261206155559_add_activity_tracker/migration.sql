/*
  Warnings:

  - Added the required column `userId` to the `Activity` table without a default value. This is not possible if the table is not empty.

*/
-- DropIndex
DROP INDEX "Activity_endTime_idx";

-- DropIndex
DROP INDEX "Activity_startTime_idx";

-- AlterTable
ALTER TABLE "Activity" ADD COLUMN     "userId" TEXT NOT NULL,
ALTER COLUMN "duration" DROP NOT NULL,
ALTER COLUMN "endTime" DROP NOT NULL;

-- CreateIndex
CREATE INDEX "Activity_userId_startTime_idx" ON "Activity"("userId", "startTime");

-- CreateIndex
CREATE INDEX "Activity_userId_endTime_idx" ON "Activity"("userId", "endTime");

-- AddForeignKey
ALTER TABLE "Activity" ADD CONSTRAINT "Activity_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
