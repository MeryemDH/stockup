-- AlterTable
ALTER TABLE "SuggestedProduct"
ADD COLUMN "isRead" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "readAt" TIMESTAMP(3),
ADD COLUMN "isDone" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN "doneAt" TIMESTAMP(3);

-- CreateIndex
CREATE INDEX "SuggestedProduct_isRead_idx" ON "SuggestedProduct"("isRead");

-- CreateIndex
CREATE INDEX "SuggestedProduct_isDone_idx" ON "SuggestedProduct"("isDone");
