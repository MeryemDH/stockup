/*
  Warnings:

  - A unique constraint covering the columns `[shopName]` on the table `Profile` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `shopName` to the `Profile` table without a default value. This is not possible if the table is not empty.
  - Made the column `address` on table `Profile` required. This step will fail if there are existing NULL values in that column.
  - Made the column `phoneNumber` on table `Profile` required. This step will fail if there are existing NULL values in that column.
  - Made the column `username` on table `User` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "shopName" TEXT NOT NULL,
ALTER COLUMN "address" SET NOT NULL,
ALTER COLUMN "phoneNumber" SET NOT NULL;

-- AlterTable
ALTER TABLE "User" ALTER COLUMN "username" SET NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Profile_shopName_key" ON "Profile"("shopName");
