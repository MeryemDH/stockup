-- Remove DISABLED value from DiscountStatus enum (PostgreSQL requires recreating the type)
ALTER TYPE "DiscountStatus" RENAME TO "DiscountStatus_old";
CREATE TYPE "DiscountStatus" AS ENUM ('ACTIVE', 'SCHEDULED', 'EXPIRED');
DROP TYPE "DiscountStatus_old";

-- DropColumn isDisabled from Discount
ALTER TABLE "Discount" DROP COLUMN "isDisabled";

-- Rename DiscountId -> discountId in DiscountProduct
-- Drop FK and PK first
ALTER TABLE "DiscountProduct" DROP CONSTRAINT "DiscountProduct_DiscountId_fkey";
ALTER TABLE "DiscountProduct" DROP CONSTRAINT "DiscountProduct_pkey";

-- Rename column
ALTER TABLE "DiscountProduct" RENAME COLUMN "DiscountId" TO "discountId";

-- Recreate PK and FK with new column name
ALTER TABLE "DiscountProduct" ADD CONSTRAINT "DiscountProduct_pkey" PRIMARY KEY ("discountId", "productId");
ALTER TABLE "DiscountProduct" ADD CONSTRAINT "DiscountProduct_discountId_fkey" FOREIGN KEY ("discountId") REFERENCES "Discount"("id") ON DELETE CASCADE ON UPDATE CASCADE;
