/*
  Warnings:

  - You are about to drop the column `isActive` on the `Promotion` table. All the data in the column will be lost.

*/
-- CreateEnum
CREATE TYPE "PromotionStatus" AS ENUM ('ACTIVE', 'SCHEDULED', 'EXPIRED', 'DISABLED');

-- DropIndex
DROP INDEX "Promotion_isActive_idx";

-- AlterTable
ALTER TABLE "Promotion" DROP COLUMN "isActive",
ADD COLUMN     "status" "PromotionStatus" NOT NULL DEFAULT 'SCHEDULED';

-- CreateIndex
CREATE INDEX "Promotion_status_idx" ON "Promotion"("status");
