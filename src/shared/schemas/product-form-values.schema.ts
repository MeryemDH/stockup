import { z } from 'zod';

type Translator = (key: string, options?: Record<string, unknown>) => string;


export const createProductSchema = (t: Translator) => {
  const requiredMsg = t('forms.validation.required');


  const multiLangTextSchema = z.object({
    fr: z.string().trim().min(1, requiredMsg),
    en: z.string().trim().min(1, requiredMsg),
    ar: z.string().trim().min(1, requiredMsg)
  });

  return z.object({
    names: multiLangTextSchema,
    descriptions: z.object({
      fr: z.string().trim().optional().default(''),
      en: z.string().trim().optional().default(''),
      ar: z.string().trim().optional().default('')
    }),
    price : z.coerce
    .number({ required_error: requiredMsg , invalid_type_error: requiredMsg })
      .finite()
      .min(1, requiredMsg),

    stock : z.coerce
      .number({ required_error: requiredMsg , invalid_type_error: requiredMsg })
      .int()
      .finite()
      .min(1, requiredMsg),
    images: z.array(z.string()).min(1, requiredMsg),
    isActive: z.boolean().default(true),
    categoryIds: z.array(z.string()).min(1, requiredMsg)
  });
};

// Backward-compatible default export for call sites that don't pass a translator.
export const productSchema = createProductSchema((key) => key);

export type ProductFormValues = z.infer<typeof productSchema>;
