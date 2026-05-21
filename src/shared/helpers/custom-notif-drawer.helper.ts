import { z } from 'zod';
import type { CustomNotificationNode } from '@features/custom-notifications/types';
import { toMultiLang } from '@shared/helpers/convert-to-multiLang.helper';
import { stripHtmlAll } from './strip-html-helper';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const customNotifSchema = z.object({
  titles: z.object({
    fr: z.string().trim().min(2),
    en: z.string().trim().min(2),
    ar: z.string().trim().min(2)
  }),
  descriptions: z.object({
    fr: z.string().trim().min(2),
    en: z.string().trim().min(2),
    ar: z.string().trim().min(2)
  }),
  imageUrl: z.string().optional(),
  scheduledAt: z.string().min(1)
});

export type CustomNotifFormValues = z.infer<typeof customNotifSchema>;

/* -------------------------------------------------------------------------- */
/*                                 Defaults                                   */
/* -------------------------------------------------------------------------- */

export const CUSTOM_NOTIF_DEFAULTS: CustomNotifFormValues = {
  titles: { fr: '', en: '', ar: '' },
  descriptions: { fr: '', en: '', ar: '' },
  imageUrl: '',
  scheduledAt: ''
};

/* -------------------------------------------------------------------------- */
/*                                 Helpers                                    */
/* -------------------------------------------------------------------------- */

export function buildNotifEditDefaults(
  n: CustomNotificationNode
): CustomNotifFormValues {
  return {
    titles: toMultiLang(n.titleI18n),
    descriptions: toMultiLang(n.bodyI18n),
    imageUrl: n.imageUrl ?? '',
    scheduledAt: (() => {
      const d = new Date(n.scheduledAt);
      const p = (v: number) => String(v).padStart(2, '0');
      return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
    })()
  };
}

export function buildNotifPayload(
  values: CustomNotifFormValues,
  imageUrl?: string
) {
  return {
    titleFr: values.titles.fr,
    titleEn: values.titles.en,
    titleAr: values.titles.ar,
    bodyFr: stripHtmlAll(values.descriptions.fr).trim(),
    bodyEn: stripHtmlAll(values.descriptions.en).trim(),
    bodyAr: stripHtmlAll(values.descriptions.ar).trim(),
    ...(imageUrl !== undefined && { imageUrl }),
    scheduledAt: new Date(values.scheduledAt).toISOString()
  };
}
