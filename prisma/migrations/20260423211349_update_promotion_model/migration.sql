/*
  Warnings:

  - You are about to drop the column `status` on the `Promotion` table. All the data in the column will be lost.

*/
-- DropIndex
DROP INDEX "Promotion_status_idx";

-- AlterTable
ALTER TABLE "Promotion" DROP COLUMN "status",
ADD COLUMN     "isDisabled" BOOLEAN NOT NULL DEFAULT false;
