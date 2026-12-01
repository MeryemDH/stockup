-- Ã¢â€˜Â  CrÃƒÂ©er le type et les nouvelles tables D'ABORD
CREATE TYPE "LanguageCode" AS ENUM ('FR', 'EN', 'AR');

CREATE TABLE "TranslationKey" (
    "id" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "TranslationKey_pkey" PRIMARY KEY ("id")
);

CREATE TABLE "Translation" (
    "id" TEXT NOT NULL,
    "text" TEXT NOT NULL,
    "language" "LanguageCode" NOT NULL,
    "translationKeyId" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    CONSTRAINT "Translation_pkey" PRIMARY KEY ("id")
);

-- Ã¢â€˜Â¡ Ajouter les nouvelles colonnes comme NULLABLE d'abord
ALTER TABLE "Category" ADD COLUMN "descriptionId" TEXT;
ALTER TABLE "Category" ADD COLUMN "displayNameId" TEXT;  -- nullable pour l'instant

ALTER TABLE "Product" ADD COLUMN "descriptionId" TEXT;
ALTER TABLE "Product" ADD COLUMN "displayNameId" TEXT;   -- nullable pour l'instant

-- Ã¢â€˜Â¢ BACKFILL : crÃƒÂ©er un TranslationKey + Translation FR pour chaque ligne existante
DO $$
DECLARE
  rec RECORD;
  new_key_id TEXT;
BEGIN

  -- Backfill Categories
  FOR rec IN SELECT id, name FROM "Category" LOOP
    new_key_id := gen_random_uuid()::text;

    INSERT INTO "TranslationKey" ("id", "createdAt", "updatedAt")
    VALUES (new_key_id, NOW(), NOW());

    INSERT INTO "Translation" ("id", "text", "language", "translationKeyId", "createdAt", "updatedAt")
    VALUES (gen_random_uuid()::text, rec.name, 'FR', new_key_id, NOW(), NOW());

    UPDATE "Category" SET "displayNameId" = new_key_id WHERE id = rec.id;
  END LOOP;

  -- Backfill Products
  FOR rec IN SELECT id, name FROM "Product" LOOP
    new_key_id := gen_random_uuid()::text;

    INSERT INTO "TranslationKey" ("id", "createdAt", "updatedAt")
    VALUES (new_key_id, NOW(), NOW());

    INSERT INTO "Translation" ("id", "text", "language", "translationKeyId", "createdAt", "updatedAt")
    VALUES (gen_random_uuid()::text, rec.name, 'FR', new_key_id, NOW(), NOW());

    UPDATE "Product" SET "displayNameId" = new_key_id WHERE id = rec.id;
  END LOOP;

END $$;

-- Ã¢â€˜Â£ Maintenant on peut passer en NOT NULL (toutes les lignes ont une valeur)
ALTER TABLE "Category" ALTER COLUMN "displayNameId" SET NOT NULL;
ALTER TABLE "Product"  ALTER COLUMN "displayNameId" SET NOT NULL;

-- Ã¢â€˜Â¤ Supprimer les anciennes colonnes (donnÃƒÂ©es migrÃƒÂ©es, on peut drop)
DROP INDEX "Category_name_key";
DROP INDEX "Product_name_key";
ALTER TABLE "Category" DROP COLUMN "name", DROP COLUMN "description";
ALTER TABLE "Product"  DROP COLUMN "name", DROP COLUMN "description";

-- Ã¢â€˜Â¥ Index et foreign keys
CREATE INDEX "Translation_language_idx" ON "Translation"("language");
CREATE UNIQUE INDEX "Translation_translationKeyId_language_key" ON "Translation"("translationKeyId", "language");
CREATE INDEX "Category_displayNameId_idx" ON "Category"("displayNameId");
CREATE INDEX "Product_displayNameId_idx" ON "Product"("displayNameId");

ALTER TABLE "Translation"
  ADD CONSTRAINT "Translation_translationKeyId_fkey"
  FOREIGN KEY ("translationKeyId") REFERENCES "TranslationKey"("id") ON DELETE CASCADE ON UPDATE CASCADE;

ALTER TABLE "Category"
  ADD CONSTRAINT "Category_displayNameId_fkey"
  FOREIGN KEY ("displayNameId") REFERENCES "TranslationKey"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Category"
  ADD CONSTRAINT "Category_descriptionId_fkey"
  FOREIGN KEY ("descriptionId") REFERENCES "TranslationKey"("id") ON DELETE SET NULL ON UPDATE CASCADE;

ALTER TABLE "Product"
  ADD CONSTRAINT "Product_displayNameId_fkey"
  FOREIGN KEY ("displayNameId") REFERENCES "TranslationKey"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

ALTER TABLE "Product"
  ADD CONSTRAINT "Product_descriptionId_fkey"
  FOREIGN KEY ("descriptionId") REFERENCES "TranslationKey"("id") ON DELETE SET NULL ON UPDATE CASCADE;