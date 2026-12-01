-- Add orderNumber as nullable first to handle existing rows
ALTER TABLE "Order" ADD COLUMN "orderNumber" TEXT;

-- Backfill existing rows: #ORD-YYYY-NNN based on createdAt year and position
UPDATE "Order" o
SET "orderNumber" = sub."orderNumber"
FROM (
  SELECT
    id,
    '#ORD-' || EXTRACT(YEAR FROM "createdAt")::TEXT || '-' ||
      LPAD(
        ROW_NUMBER() OVER (
          PARTITION BY EXTRACT(YEAR FROM "createdAt")
          ORDER BY "createdAt"
        )::TEXT,
        3, '0'
      ) AS "orderNumber"
  FROM "Order"
) sub
WHERE o.id = sub.id;

-- Make column NOT NULL and add unique constraint
ALTER TABLE "Order" ALTER COLUMN "orderNumber" SET NOT NULL;
CREATE UNIQUE INDEX "Order_orderNumber_key" ON "Order"("orderNumber");
CREATE INDEX "Order_orderNumber_idx" ON "Order"("orderNumber");

-- Drop statusUpdatedAt
ALTER TABLE "Order" DROP COLUMN "statusUpdatedAt";
