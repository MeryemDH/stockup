import { z } from 'zod';
import { stripHtmlAll } from '@shared/helpers/strip-html-helper';

type Translator = (key: string, options?: Record<string, unknown>) => string;

export const createCategorySchema = (t: Translator) => {
  const requiredMsg = t('forms.validation.required');
  const max100Msg = t('forms.validation.maxChars', { max: 100 });

  const hasMeaningfulText = (html: string) => {
    const text = stripHtmlAll(html)
      // TipTap/ProseMirror can leave invisible characters behind
      .replace(/\u200B/g, '')
      // handle actual non‑breaking spaces (not only &nbsp;)
      .replace(/\u00A0/g, ' ')
      .trim();
    return text.length > 0;
  };

  return z.object({
    names: z.object({
      fr: z.string().min(1, requiredMsg).max(100, max100Msg),
      en: z.string().min(1, requiredMsg).max(100, max100Msg),
      ar: z.string().min(1, requiredMsg).max(100, max100Msg)
    }),
    descriptions: z.object({
      fr: z.string().refine((v) => hasMeaningfulText(v), requiredMsg),
      en: z.string().refine((v) => hasMeaningfulText(v), requiredMsg),
      ar: z.string().refine((v) => hasMeaningfulText(v), requiredMsg)
    }),
    isActive: z.boolean()
  });
};

// Backward-compatible default export for call sites that don't pass a translator.
// (Will use the raw keys if i18n isn't initialized yet.)
export const categorySchema = createCategorySchema((key) => key);

export type CategoryFormValues = z.infer<typeof categorySchema>;