/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Percent, DollarSign, Clock } from 'lucide-react';
import { FormDrawer } from '@shared/components/ui/form-drawer';
import { FormFieldWrapper } from '@shared/components/ui/form-field-wrapper';
import { Input } from '@shared/components/ui/input';
import { DatePickerPopup } from '@shared/components/ui/date-picker-popup';
import {
  CreateDiscountBodySchema,
  type CreateDiscountBodyInput,
  useCreateDiscount
} from '../api/create-discount';
import { useUpdateDiscount } from '../api/update-discount';
import { computePromoStatus } from '@shared/helpers/compute-promo-status.helper';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { DiscountType } from '@shared/types/enum';
import { Button } from '@shared/components/ui';
import { CellDiscountStatusBadge } from '@shared/components/ui/datatable/components/CellDiscountStatusBadge';
import { CategoryProductCascade } from '@shared/components/ui/category-product-cascade';
import { useStore } from '@shared/store';
import { type DiscountEditPromo } from '../types';

/* -------------------------------------------------------------------------- */
/*                                 Constants                                  */
/* -------------------------------------------------------------------------- */
const FORM_DEFAULTS: CreateDiscountBodyInput = {
  name: '',
  discountType: DiscountType.PERCENTAGE,
  discountValue: 0,
  startDate: '',
  endDate: '',
  productIds: []
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
type DiscountDrawerProps = {
  promo?: DiscountEditPromo | null;
};

export function DiscountDrawer({ promo = null }: DiscountDrawerProps) {
  const { i18n } = useTranslation();
  const { drawer, closeDrawer } = useStore();

  const open =
    drawer === 'discountDrawer-new' ||
    (drawer?.startsWith('discountDrawer-') ?? false);
  const isEdit = !!promo;

  const todayISO = new Date().toISOString().split('T')[0];

  // categoryIds is UI-only (cascade filter) — not part of the API body
  const [selectedCategoryIds, setSelectedCategoryIds] = useState<string[]>([]);

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
    reset,
    watch,
    setValue
  } = useForm<CreateDiscountBodyInput>({
    resolver: zodResolver(CreateDiscountBodySchema),
    defaultValues: FORM_DEFAULTS
  });

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        reset(FORM_DEFAULTS);
        setSelectedCategoryIds([]);
      }, 300);
      return;
    }
    if (promo) {
      reset({
        name: promo.name,
        discountType: promo.discountType,
        discountValue: promo.discountValue,
        startDate: promo.startDate.slice(0, 10),
        endDate: promo.endDate.slice(0, 10),
        productIds: promo.productIds ?? []
      });
      setSelectedCategoryIds(promo.categoryIds ?? []);
    }
  }, [open, promo, reset]);

  /* --------------------------------- Hooks --------------------------------- */
  const { mutateAsync: createDiscount, isPending: isCreating } =
    useCreateDiscount({
      mutationConfig: {
        onSuccess: () => showSuccessNotification(i18n.t('promos.created'))
      }
    });

  const { mutateAsync: updateDiscount, isPending: isUpdating } =
    useUpdateDiscount({
      mutationConfig: {
        onSuccess: () => showSuccessNotification(i18n.t('promos.updated'))
      }
    });

  /* -------------------------------- Watches -------------------------------- */
  const watchType = watch('discountType');
  const watchValue = watch('discountValue');
  const watchStart = watch('startDate');
  const watchEnd = watch('endDate');
  const watchProductIds = watch('productIds') as string[];

  const liveStatus =
    watchStart && watchEnd
      ? computePromoStatus(watchStart, watchEnd, true)
      : null;

  const duration =
    watchStart && watchEnd && new Date(watchEnd) > new Date(watchStart)
      ? Math.ceil(
          (new Date(watchEnd).getTime() - new Date(watchStart).getTime()) /
            86400000
        )
      : 0;

  const isSaving = isSubmitting || isCreating || isUpdating;

  /* ------------------------------- Handlers -------------------------------- */
  const onSubmit = async (data: CreateDiscountBodyInput) => {
    const body: CreateDiscountBodyInput = {
      ...data,
      startDate: new Date(data.startDate).toISOString(),
      endDate: new Date(data.endDate).toISOString()
    };

    if (isEdit && promo) {
      await updateDiscount({ params: { discountId: promo.id }, body });
    } else {
      await createDiscount({ body });
    }
    closeDrawer();
  };

  /* -------------------------------- Render --------------------------------- */
  return (
    <FormDrawer
      open={open}
      onClose={closeDrawer}
      title={isEdit ? i18n.t('promos.edit') : i18n.t('promos.new')}
      width="xl"
      isSubmitting={isSaving}
      isDirty={isEdit ? isDirty : undefined}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={isEdit ? i18n.t('common.save') : i18n.t('promos.new')}
    >
      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3">
        {i18n.t('promos.name')}
      </p>
      <div className="space-y-4">
        <FormFieldWrapper
          label={i18n.t('promos.name')}
          error={errors.name?.message}
          required
        >
          <Input
            {...register('name')}
            placeholder="Ex: Soldes d'été, Flash Sale Weekend..."
          />
        </FormFieldWrapper>
      </div>

      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3 mt-6">
        {i18n.t('promos.discountType')}
      </p>
      <div className="flex gap-2 mb-4">
        {([DiscountType.PERCENTAGE, DiscountType.AMOUNT] as const).map(
          (type) => (
            <Button
              key={type}
              type="button"
              onClick={() =>
                setValue('discountType', type, { shouldDirty: true })
              }
              className={`flex-1 py-2.5 px-4 h-15 rounded-xl border text-sm font-semibold flex items-center justify-center gap-1.5 transition-all ${
                watchType === type
                  ? 'border-(--primary) bg-(--primary)/15 text-(--primary)'
                  : 'border-(--border) bg-(--accent) text-(--muted-foreground) hover:text-(--foreground)'
              }`}
            >
              {type === DiscountType.PERCENTAGE ? (
                <>
                  <Percent className="h-3.5 w-3.5" /> {i18n.t('promos.percentage')}
                </>
              ) : (
                <>
                  <DollarSign className="h-3.5 w-3.5" /> {i18n.t('promos.fixed')}
                </>
              )}
            </Button>
          )
        )}
      </div>

      <FormFieldWrapper
        label={i18n.t('promos.discountValue')}
        error={errors.discountValue?.message}
        required
      >
        <div className="flex items-center gap-3">
          <Input
            type="number"
            step={watchType === DiscountType.PERCENTAGE ? 1 : 0.01}
            max={watchType === DiscountType.PERCENTAGE ? 100 : undefined}
            {...register('discountValue', { valueAsNumber: true })}
            placeholder={
              watchType === DiscountType.PERCENTAGE ? '20' : '15.00'
            }
          />
          <span className="gradient-primary h-10 inline-flex items-center text-(--primary-foreground) px-4 py-1.5 rounded-xl text-sm font-bold whitespace-nowrap shrink-0">
            -{watchType === DiscountType.PERCENTAGE
              ? ` ${watchValue} %`
              : ` ${watchValue.toFixed(2)} TND`}
          </span>
        </div>
      </FormFieldWrapper>

      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3 mt-6">
        {i18n.t('promos.period')}
      </p>
      <div className="grid grid-cols-2 gap-4">
        <DatePickerPopup
          value={watchStart}
          onChange={(val) => {
            setValue('startDate', val, {
              shouldValidate: true,
              shouldDirty: true
            });
            const currentEnd = watch('endDate');
            if (currentEnd && val && currentEnd < val) {
              setValue('endDate', '', { shouldValidate: true });
            }
          }}
          label={`${i18n.t('promos.startDate')} `}
          placeholder={i18n.t('promos.startDate')}
          minDate={todayISO}
          maxDate={watchEnd || undefined}
          error={errors.startDate?.message}
        />
        <DatePickerPopup
          value={watchEnd}
          onChange={(val) =>
            setValue('endDate', val, {
              shouldValidate: true,
              shouldDirty: true
            })
          }
          label={`${i18n.t('promos.endDate')} `}
          placeholder={i18n.t('promos.endDate')}
          minDate={watchStart || todayISO}
          error={errors.endDate?.message}
        />
      </div>
      {duration > 0 && (
        <div className="flex items-center gap-3 mt-2 text-xs text-(--muted-foreground)">
          <Clock className="h-3.5 w-3.5" />
          <span>
            {i18n.t('promos.duration')}: {duration} {i18n.t('promos.days')}
          </span>
          {liveStatus && (
            <CellDiscountStatusBadge status={liveStatus} size="sm" />
          )}
        </div>
      )}

      <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3 mt-6">
        {i18n.t('promos.categoriesAndProducts')}
      </p>
      <CategoryProductCascade
        selectedCategoryIds={selectedCategoryIds}
        selectedProductIds={watchProductIds}
        initialSelectedProducts={isEdit ? (promo?.selectedProducts ?? []) : []}
        onCategoryChange={setSelectedCategoryIds}
        onProductChange={(ids) =>
          setValue('productIds', ids, { shouldDirty: true, shouldValidate: true })
        }
        error={errors.productIds?.message ? i18n.t('promos.productsRequired') : undefined}
      />
    </FormDrawer>
  );
}
