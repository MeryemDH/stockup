-- CustomNotification: replace titleI18n/bodyI18n (Json) with TranslationKey FK relations

ALTER TABLE "CustomNotification" DROP COLUMN "titleI18n";
ALTER TABLE "CustomNotification" DROP COLUMN "bodyI18n";

ALTER TABLE "CustomNotification" ADD COLUMN "titleKeyId" TEXT NOT NULL;
ALTER TABLE "CustomNotification" ADD COLUMN "bodyKeyId" TEXT NOT NULL;

ALTER TABLE "CustomNotification"
  ADD CONSTRAINT "CustomNotification_titleKeyId_fkey"
  FOREIGN KEY ("titleKeyId") REFERENCES "TranslationKey"("id")
  ON UPDATE CASCADE ON DELETE RESTRICT;

ALTER TABLE "CustomNotification"
  ADD CONSTRAINT "CustomNotification_bodyKeyId_fkey"
  FOREIGN KEY ("bodyKeyId") REFERENCES "TranslationKey"("id")
  ON UPDATE CASCADE ON DELETE RESTRICT;
