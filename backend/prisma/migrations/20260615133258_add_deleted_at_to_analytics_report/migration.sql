-- AlterTable
ALTER TABLE "AnalyticsReport" ADD COLUMN     "deletedAt" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "AnalyticsReport_deletedAt_idx" ON "AnalyticsReport"("deletedAt");
