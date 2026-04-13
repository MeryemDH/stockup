import { z } from 'zod';
import { stripHtmlAll } from '@shared/helpers/strip-html-helper';

type Translator = (key: string, options?: Record<string, unknown>) => string;

export const createCategorySchema = (t: Translator) => {
  const requiredMsg = t('forms.validation.required');
  const max100Msg = t('forms.validation.maxChars', { max: 100 });
  const max255Msg = t('forms.validation.maxChars', { max: 255 });

  const descriptionField = z
    .string()
    .refine(
      (html) => stripHtmlAll(html).length <= 255,
      max255Msg
    );

  return z.object({
    names: z.object({
      fr: z.string().min(1, requiredMsg).max(100, max100Msg),
      en: z.string().min(1, requiredMsg).max(100, max100Msg),
      ar: z.string().min(1, requiredMsg).max(100, max100Msg)
    }),
    descriptions: z.object({
      fr: descriptionField,
      en: descriptionField,
      ar: descriptionField
    }),
    isActive: z.boolean()
  });
};

export const categorySchema = createCategorySchema((key) => key);
export type CategoryFormValues = z.infer<typeof categorySchema>;
