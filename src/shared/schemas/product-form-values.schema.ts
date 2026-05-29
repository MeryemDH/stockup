/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import i18n from '@i18n/index';
import { SaleUnit, StockStatus } from '@shared/types/enum';
import { z } from 'zod';

/* -------------------------------------------------------------------------- */
/*                                   Schemas                                  */
/* -------------------------------------------------------------------------- */
export const createProductSchema = () => {
  const requiredMsg = i18n.t('forms.validation.required');
  const mustBeNumber = i18n.t('forms.validation.mustBeNumber');

  return z.object({
    names: z.object({
      fr: z.string().trim().min(1, requiredMsg),
      en: z.string().trim().min(1, requiredMsg),
      ar: z.string().trim().min(1, requiredMsg)
    }),

    descriptions: z.object({
      fr: z.string().trim().optional().default(''),
      en: z.string().trim().optional().default(''),
      ar: z.string().trim().optional().default('')
    }),

    price: z.coerce
      .number({
        required_error: requiredMsg,
        invalid_type_error: mustBeNumber
      })
      .finite()
      .min(1, requiredMsg),

    stock: z.coerce
      .number({
        required_error: requiredMsg,
        invalid_type_error: mustBeNumber
      })
      .int()
      .finite()
      .min(0, requiredMsg),
    stockStatus: z.nativeEnum(StockStatus).default(StockStatus.IN_STOCK),
    saleUnit: z.nativeEnum(SaleUnit).default(SaleUnit.PIECE),

    images: z.array(z.string()).min(1, requiredMsg),

    isActive: z.boolean().default(true),

    categoryIds: z.array(z.string()).min(1, requiredMsg),
    lowStockThreshold: z.preprocess(
      (v) => {
        if (v === '' || v === null || v === undefined) return undefined;
        if (typeof v === 'number' && Number.isNaN(v)) return undefined;
        return v;
      },
      z
        .number({
          required_error: requiredMsg,
          invalid_type_error: mustBeNumber
        })
        .int()
        .finite()
        .min(1, requiredMsg)
    ),

    maxQuantityPerOrder: z.preprocess(
      (v) => {
        if (v === '' || v === null || v === undefined) return undefined;
        if (typeof v === 'number' && Number.isNaN(v)) return undefined;
        return v;
      },
      z
        .number({ invalid_type_error: mustBeNumber })
        .int()
        .finite()
        .min(1, i18n.t('forms.validation.mustBeGreaterThan', { value: 0 }))
        .optional()
    )
  });
};

export type ProductFormValues = z.infer<ReturnType<typeof createProductSchema>>;
