-- CreateTable
CREATE TABLE "SuggestedProduct" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "brand" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "SuggestedProduct_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "SuggestedProduct_userId_idx" ON "SuggestedProduct"("userId");

-- AddForeignKey
ALTER TABLE "SuggestedProduct" ADD CONSTRAINT "SuggestedProduct_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE CASCADE ON UPDATE CASCADE;
