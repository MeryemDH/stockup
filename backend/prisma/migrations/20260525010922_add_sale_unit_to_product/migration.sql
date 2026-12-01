-- CreateEnum
CREATE TYPE "SaleUnit" AS ENUM ('PIECE', 'BOX');

-- AlterTable
ALTER TABLE "Product" ADD COLUMN     "saleUnit" "SaleUnit" NOT NULL DEFAULT 'PIECE';
