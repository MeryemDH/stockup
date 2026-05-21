-- Update Profile.legalVerificationStatus default to NOT_SUBMITTED
-- (NOT_SUBMITTED was added and committed in the previous migration)
ALTER TABLE "Profile" ALTER COLUMN "legalVerificationStatus" SET DEFAULT 'NOT_SUBMITTED'::"LegalVerificationStatus";

-- Remove auto-generated defaults no longer declared in the Prisma schema
ALTER TABLE "DeviceToken" ALTER COLUMN "updatedAt" DROP DEFAULT;
ALTER TABLE "Notification" ALTER COLUMN "titleI18n" DROP DEFAULT;
ALTER TABLE "Notification" ALTER COLUMN "bodyI18n" DROP DEFAULT;
