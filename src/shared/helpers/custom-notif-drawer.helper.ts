import { z } from 'zod';
import type { CustomNotificationNode } from '@features/custom-notifications/types';
import { stripHtmlAll } from './strip-html-helper';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                    */
/* -------------------------------------------------------------------------- */

export const customNotifSchema = z.object({
  titles: z.object({
    fr: z.string().trim().min(2),
    ar: z.string().trim().min(2)
  }),
  descriptions: z.object({
    fr: z.string().trim().default(''),
    ar: z.string().trim().default('')
  }),
  imageUrl: z.string().url().optional().or(z.literal('')),
  scheduledAt: z.string().min(1)
});

export type CustomNotifFormValues = z.infer<typeof customNotifSchema>;

/* -------------------------------------------------------------------------- */
/*                                 Defaults                                   */
/* -------------------------------------------------------------------------- */

export const CUSTOM_NOTIF_DEFAULTS: CustomNotifFormValues = {
  titles: { fr: '', ar: '' },
  descriptions: { fr: '', ar: '' },
  imageUrl: '',
  scheduledAt: ''
};

/* -------------------------------------------------------------------------- */
/*                                 Helpers                                    */
/* -------------------------------------------------------------------------- */

function readTranslations(
  text: { translations?: Array<{ language?: { code?: string }; text: string }> } | null | undefined
) {
  const result = { fr: '', ar: '' };
  if (!text) return result;
  for (const t of text.translations ?? []) {
    const code = t.language?.code?.toLowerCase();
    if (code === 'fr' || code === 'ar') result[code as 'fr' | 'ar'] = t.text;
  }
  return result;
}

export function buildNotifEditDefaults(
  n: CustomNotificationNode,
  options?: { clearSchedule?: boolean }
): CustomNotifFormValues {
  return {
    titles: readTranslations(n.titleI18n),
    descriptions: readTranslations(n.bodyI18n),
    imageUrl: n.imageUrl ?? '',
    scheduledAt: options?.clearSchedule
      ? ''
      : (() => {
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
  const bodyFr = stripHtmlAll(values.descriptions?.fr ?? '').trim();
  const bodyAr = stripHtmlAll(values.descriptions?.ar ?? '').trim();
  return {
    titleFr: values.titles.fr,
    titleAr: values.titles.ar,
    ...(bodyFr && { bodyFr }),
    ...(bodyAr && { bodyAr }),
    ...(imageUrl && { imageUrl }),
    scheduledAt: new Date(values.scheduledAt).toISOString()
  };
}
