/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { CustomNotificationStatus, LanguageCode } from 'src/utils/enums';

//includes
const NOTIF_INCLUDE = {
  titleKey: { include: { translations: true } },
  bodyKey: { include: { translations: true } },
};

/* ************************************************************************** */
/*                                  Types                                   */
/* ************************************************************************** */
type RawTranslation = { id: string; language: LanguageCode; text: string };
type RawTranslationKey = { id: string; translations: RawTranslation[] };

type RawCustomNotification = {
  id: string;
  titleKey: RawTranslationKey;
  bodyKey: RawTranslationKey | null;
  imageUrl: string;
  scheduledAt: Date;
  status: CustomNotificationStatus;
  sentAt: Date | null;
  createdById: string;
  createdAt: Date;
  updatedAt: Date;
};

export type { RawCustomNotification, RawTranslation, RawTranslationKey };
export { NOTIF_INCLUDE };
