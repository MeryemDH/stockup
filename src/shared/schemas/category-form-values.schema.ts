/* -------------------------------------------------------------------------- */
/*                                  Dependencies                              */
/* -------------------------------------------------------------------------- */
import { z } from 'zod';
import { stripHtmlAll } from '@shared/helpers/strip-html-helper';

/* -------------------------------------------------------------------------- */
/*                                  Types                                     */
/* -------------------------------------------------------------------------- */
type Translator = (key: string, options?: Record<string, unknown>) => string;

/* -------------------------------------------------------------------------- */
/*                                  Schema                                   */
/* -------------------------------------------------------------------------- */

/**
 * Creates a schema for a category form.
 *
 * @param {Translator} Translator object.
 *
 * @returns {CategoryFormValues} Zod schema.
 */

/**
 * Creates a schema for a category form.
 *
 * @param {translator} Translator object.
 *
 * @returns {CategoryFormValues} Zod schema.
 *
 * The schema has the following properties:
 *   - names: an object with fr, en and ar properties. Each property is a string with a minimum length of 1 character and a maximum length of 100 characters.
 *   - descriptions: an object with fr, en and ar properties. Each property is a string with a minimum length of 1 character and a maximum length of 255 characters.
 *   - isActive: a boolean representing the active status of the category.
 */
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
