-- CreateEnum
CREATE TYPE "CustomNotificationStatus" AS ENUM ('SCHEDULED', 'SENT', 'FAILED');

-- CreateTable
CREATE TABLE "CustomNotification" (
    "id"          TEXT NOT NULL,
    "titleI18n"   JSONB NOT NULL,
    "bodyI18n"    JSONB NOT NULL,
    "imageUrl"    TEXT,
    "scheduledAt" TIMESTAMP(3) NOT NULL,
    "status"      "CustomNotificationStatus" NOT NULL DEFAULT 'SCHEDULED',
    "sentAt"      TIMESTAMP(3),
    "createdById" TEXT NOT NULL,
    "createdAt"   TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt"   TIMESTAMP(3) NOT NULL,

    CONSTRAINT "CustomNotification_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "CustomNotification_status_scheduledAt_idx" ON "CustomNotification"("status", "scheduledAt");

-- AddForeignKey
ALTER TABLE "CustomNotification"
    ADD CONSTRAINT "CustomNotification_createdById_fkey"
    FOREIGN KEY ("createdById") REFERENCES "User"("id")
    ON DELETE RESTRICT ON UPDATE CASCADE;
