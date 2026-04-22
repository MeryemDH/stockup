/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Settings2, Info } from 'lucide-react';
import { Input } from './input';
import { FormFieldWrapper } from './form-field-wrapper';
import type { UseFormRegister, FieldErrors } from 'react-hook-form';
import { ProductFormValues } from '@shared/schemas/product-form-values.schema';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type ProductThresholdsSectionProps = {
  register: UseFormRegister<ProductFormValues>;
  errors: FieldErrors<ProductFormValues>;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function ProductThresholdsSection({ register, errors }: ProductThresholdsSectionProps) {
  const { i18n } = useTranslation();
/** ******************************** RENDERING ******************************* */
  return (
    <div className="mt-6">
      <div className="flex items-center gap-2">
        <Settings2 className="h-4 w-4 text-(--muted-foreground)" />
        <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground)">
          {i18n.t('products.thresholds.section')}
        </p>
      </div>

      <div className=" p-4 space-y-4">
        {/* Max quantity */}
        <FormFieldWrapper
          label={i18n.t('products.thresholds.maxQty')}
          error={errors.maxQuantityPerOrder?.message}
        >
          <div className="flex items-center gap-2">
            <Input
              type="number"
              min={1}
              step={1}
              {...register('maxQuantityPerOrder', { valueAsNumber: true })}
              placeholder="—"
              className="flex-1"
            />
            <span className="shrink-0 inline-flex h-8 items-center rounded-md bg-(--accent) border border-(--border) px-2.5 text-xs text-(--accent-foreground)">
              {i18n.t('products.thresholds.unitLabel')}
            </span>
          </div>
          <div className="flex items-center gap-1.5 mt-1.5">
            <Info className="h-3 w-3 text-(--muted-foreground) shrink-0" />
            <span className="text-[11px] italic text-(--muted-foreground)">
              {i18n.t('products.thresholds.maxQtyHint')}
            </span>
          </div>
        </FormFieldWrapper>
      </div>
    </div>
  );
}
