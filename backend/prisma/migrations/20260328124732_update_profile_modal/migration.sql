/*
  Warnings:

  - Added the required column `city` to the `Profile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `mapsUrl` to the `Profile` table without a default value. This is not possible if the table is not empty.
  - Added the required column `postalCode` to the `Profile` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "city" TEXT NOT NULL,
ADD COLUMN     "mapsUrl" TEXT NOT NULL,
ADD COLUMN     "postalCode" TEXT NOT NULL;
