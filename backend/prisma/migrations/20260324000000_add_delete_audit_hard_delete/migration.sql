-- Drop foreign key constraints for deletedBy relations
ALTER TABLE "Category" DROP CONSTRAINT IF EXISTS "Category_deletedById_fkey";
ALTER TABLE "Product" DROP CONSTRAINT IF EXISTS "Product_deletedById_fkey";

-- Drop deletedAt and deletedById columns from Category
ALTER TABLE "Category" DROP COLUMN IF EXISTS "deletedAt";
ALTER TABLE "Category" DROP COLUMN IF EXISTS "deletedById";

-- Drop deletedAt and deletedById columns from Product
ALTER TABLE "Product" DROP COLUMN IF EXISTS "deletedAt";
ALTER TABLE "Product" DROP COLUMN IF EXISTS "deletedById";
