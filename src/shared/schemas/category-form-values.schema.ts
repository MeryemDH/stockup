/* -------------------------------------------------------------------------- */
/*                                  Dependencies                              */
/* -------------------------------------------------------------------------- */
import i18n from '@i18n/index';
import { z } from 'zod';

/* -------------------------------------------------------------------------- */
/*                                  Schema                                   */
/* -------------------------------------------------------------------------- */

export const createCategorySchema = () => {
  const requiredMsg = i18n.t('forms.validation.required');
  const max100Msg = i18n.t('forms.validation.maxChars', { max: 100 });
  const max255Msg = i18n.t('forms.validation.maxChars', { max: 255 });

  return z.object({
    names: z.object({
      fr: z.string().min(1, requiredMsg).max(100, max100Msg),
      en: z.string().min(1, requiredMsg).max(100, max100Msg),
      ar: z.string().min(1, requiredMsg).max(100, max100Msg)
    }),
    descriptions: z.object({
      fr: z.string().max(255, max255Msg).optional(),
      en: z.string().max(255, max255Msg).optional(),
      ar: z.string().max(255, max255Msg).optional()
    }),
    isActive: z.boolean(),
    isPopular: z.boolean().optional(),
    isNew: z.boolean().optional(),
    iconUrl: z.string().optional(),
    iconCloudinaryId: z.string().optional()
  });
};

export type CategoryFormValues = z.infer<
  ReturnType<typeof createCategorySchema>
>;
