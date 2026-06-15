-- CreateTable
CREATE TABLE "AnalyticsReport" (
    "id" TEXT NOT NULL,
    "month" INTEGER NOT NULL,
    "year" INTEGER NOT NULL,
    "pdfUrl" TEXT NOT NULL,
    "cloudinaryId" TEXT NOT NULL,
    "markdownSummary" TEXT NOT NULL,
    "generatedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "AnalyticsReport_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "AnalyticsReport_year_month_idx" ON "AnalyticsReport"("year", "month");

-- CreateIndex
CREATE UNIQUE INDEX "AnalyticsReport_month_year_key" ON "AnalyticsReport"("month", "year");
