-- DropForeignKey
ALTER TABLE "Category" DROP CONSTRAINT "Category_displayNameId_fkey";

-- DropForeignKey
ALTER TABLE "Product" DROP CONSTRAINT "Product_displayNameId_fkey";

-- AlterTable
ALTER TABLE "Category" ALTER COLUMN "displayNameId" DROP NOT NULL;

-- AlterTable
ALTER TABLE "Product" ALTER COLUMN "displayNameId" DROP NOT NULL;

-- AddForeignKey
ALTER TABLE "Category" ADD CONSTRAINT "Category_displayNameId_fkey" FOREIGN KEY ("displayNameId") REFERENCES "TranslationKey"("id") ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Product" ADD CONSTRAINT "Product_displayNameId_fkey" FOREIGN KEY ("displayNameId") REFERENCES "TranslationKey"("id") ON DELETE SET NULL ON UPDATE CASCADE;
