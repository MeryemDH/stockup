-- CreateEnum
CREATE TYPE "LegalVerificationStatus" AS ENUM ('PENDING', 'APPROVED', 'REJECTED');

-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "legalDocumentUrl" TEXT,
ADD COLUMN     "legalVerificationStatus" "LegalVerificationStatus" NOT NULL DEFAULT 'PENDING',
ADD COLUMN     "nationalIdImageUrl" TEXT;
