-- CreateEnum
CREATE TYPE "NotificationChannel" AS ENUM ('SMS', 'WHATSAPP');

-- AlterTable
ALTER TABLE "Profile" ADD COLUMN     "notificationChannel" "NotificationChannel" NOT NULL DEFAULT 'SMS';
