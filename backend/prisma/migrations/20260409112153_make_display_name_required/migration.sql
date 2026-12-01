/*
  Warnings:

  - Made the column `displayNameId` on table `Category` required. This step will fail if there are existing NULL values in that column.
  - Made the column `displayNameId` on table `Product` required. This step will fail if there are existing NULL values in that column.

*/
-- DropForeignKey
ALTER TABLE "Category" DROP CONSTRAINT "Category_displayNameId_fkey";

-- DropForeignKey
ALTER TABLE "Product" DROP CONSTRAINT "Product_displayNameId_fkey";

-- AlterTable
ALTER TABLE "Category" ALTER COLUMN "displayNameId" SET NOT NULL;

-- AlterTable
ALTER TABLE "Product" ALTER COLUMN "displayNameId" SET NOT NULL;

-- AddForeignKey
ALTER TABLE "Category" ADD CONSTRAINT "Category_displayNameId_fkey" FOREIGN KEY ("displayNameId") REFERENCES "TranslationKey"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_displayNameId_fkey" FOREIGN KEY ("displayNameId") REFERENCES "TranslationKey"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
