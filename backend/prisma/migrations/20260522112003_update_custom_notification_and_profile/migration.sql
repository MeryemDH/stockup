/*
  Warnings:

  - Made the column `imageUrl` on table `CustomNotification` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "CustomNotification" DROP CONSTRAINT "CustomNotification_bodyKeyId_fkey";

-- AlterTable
ALTER TABLE "CustomNotification" ALTER COLUMN "imageUrl" SET NOT NULL,
ALTER COLUMN "bodyKeyId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "userImageUrl" TEXT;

-- AddForeignKey
ALTER TABLE "CustomNotification" ADD CONSTRAINT "CustomNotification_bodyKeyId_fkey" FOREIGN KEY ("bodyKeyId") REFERENCES "TranslationKey"("id") ON DELETE SET NULL ON UPDATE CASCADE;
