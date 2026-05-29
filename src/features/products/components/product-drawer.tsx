/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronRight,
  ChevronLeft,
  Loader2,
  X,
  Settings2,
  Info,
  AlertTriangle,
  InfoIcon,
  Cog
} from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { SaleUnit, StockStatus } from '@shared/types/enum';

import type { ProductNode } from '../types';
import {
  Button,
  Input,
  MultiLangInput,
  MultiLangRichEditor,
  Switch
} from '@shared/components/ui';
import { FormFieldWrapper } from '@shared/components/ui/form-field-wrapper';
import { MultiImageUploader } from '@shared/components/ui/multi-image-uploader';
import { useGetCategories } from '@features/categories/api/get-categories';
import { useCreateProducts } from '../api/create-products';
import { useUpdateProducts } from '../api/update-products';
import { uploadProductImages } from '@lib/cloudinary';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import {
  createProductSchema,
  type ProductFormValues
} from '../../../shared/schemas/product-form-values.schema';
import { useStore } from '@shared/store';
import {
  buildProductBasePayload,
  buildProductEditDefaults,
  buildProductImagesPayload,
  PRODUCT_EMPTY_DEFAULTS
} from '@shared/helpers/product-drawer.helper';
import { useDrawerFormReset } from '@shared/hooks/use-drawer-form-reset';

/* -------------------------------------------------------------------------- */
/*                                Constants                                   */
/* -------------------------------------------------------------------------- */

const PRICE_STEP = '0.01';
const CATEGORIES_LIMIT = 10000;
const MAX_IMAGES = 5;
export const MAX_DESCRIPTION_LENGTH = 255;

const STOCK_STATUS_OPTIONS = [
  {
    value: StockStatus.IN_STOCK,
    labelKey: 'products.inStock',
    activeStyle: {
      background: 'rgba(34,197,94,0.15)',
      color: '#4ADE80',
      borderColor: 'rgba(34,197,94,0.35)'
    }
  },
  {
    value: StockStatus.LOW_STOCK,
    labelKey: 'products.lowStock',
    activeStyle: {
      background: 'rgba(245,158,11,0.15)',
      color: '#FBBF24',
      borderColor: 'rgba(245,158,11,0.35)'
    }
  },
  {
    value: StockStatus.OUT_OF_STOCK,
    labelKey: 'products.outOfStock',
    activeStyle: {
      background: 'rgba(239,68,68,0.15)',
      color: '#F87171',
      borderColor: 'rgba(239,68,68,0.35)'
    }
  }
] as const;

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */

type ProductDrawerProps = {
  product?: ProductNode | null;
};

/* -------------------------------------------------------------------------- */
/*                            Step indicator                                  */
/* -------------------------------------------------------------------------- */

function StepIndicator({
  currentStep,
  steps
}: {
  currentStep: number;
  steps: { label: string; icon: React.ReactNode }[];
}) {
  return (
    <div className="flex items-center gap-0 w-full">
      {steps.map((step, index) => {
        const isActive = index === currentStep;
        const isDone = index < currentStep;
        return (
          <div key={index} className="flex items-center flex-1 last:flex-none">
            <div className="flex items-center gap-2">
              <div
                className={`
                  flex items-center justify-center w-7 h-7 rounded-full border text-xs font-bold transition-all duration-300
                  ${isDone ? 'bg-(--primary) border-(--primary) text-white' : ''}
                  ${isActive ? 'border-(--primary) text-(--primary) bg-(--primary)/10' : ''}
                  ${!isActive && !isDone ? 'border-(--border) text-(--muted-foreground)' : ''}
                `}
              >
                {isDone ? '✓' : step.icon}
              </div>
              <span
                className={`text-xs font-medium transition-colors duration-300 ${
                  isActive ? 'text-(--foreground)' : 'text-(--muted-foreground)'
                }`}
              >
                {step.label}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div
                className={`flex-1 h-px mx-3 transition-all duration-500 ${
                  isDone ? 'bg-(--primary)' : 'bg-(--border)'
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */

const slideVariants = {
  enter: (dir: number) => ({
    x: dir > 0 ? 40 : -40,
    opacity: 0
  }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({
    x: dir > 0 ? -40 : 40,
    opacity: 0
  })
};

export function ProductDrawer({ product }: ProductDrawerProps) {
  const { i18n } = useTranslation();
  const { drawer, closeDrawer } = useStore();
  const open = drawer?.startsWith('productDrawer') ?? false;
  const isEdit = !!product;

  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [imageFiles, setImageFiles] = useState<File[]>([]);

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(createProductSchema()),
    defaultValues: PRODUCT_EMPTY_DEFAULTS,
    mode: 'onChange'
  });

  useDrawerFormReset({
    open,
    form,
    defaultValues: PRODUCT_EMPTY_DEFAULTS,
    editValues: product ? buildProductEditDefaults(product) : null,
    resetKey: product?.id ?? null
  });

  // Reset step on open/close
  useState(() => {
    if (!open) setStep(0);
  });

  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
    watch,
    setValue,
    trigger
  } = form;

  /*********************************HOOKS************************************* */
  const { mutateAsync: createProductMutation, isPending: isCreating } =
    useCreateProducts({
      mutationConfig: {
        onSuccess: () => {}
      }
    });

  const { mutateAsync: updateProductMutation, isPending: isUpdating } =
    useUpdateProducts({
      mutationConfig: {
        onSuccess: () => {}
      }
    });

  const { data: categoriesData } = useGetCategories({
    queryParamsInput: { page: 1, limit: CATEGORIES_LIMIT }
  });

  const categories = categoriesData?.data.nodes ?? [];

  /* ─── Watchers ───────────────────────────────────────────────────────────── */
  const watchStock = watch('stock');
  const watchImages = watch('images');
  const watchCats = watch('categoryIds');
  const watchActive = watch('isActive');
  const watchNames = watch('names');
  const watchDescs = watch('descriptions');
  const watchStatus = watch('stockStatus');
  const watchSaleUnit = watch('saleUnit');
  const watchThreshold = watch('lowStockThreshold');

  /* ─── Derived ────────────────────────────────────────────────────────────── */
  const nameError =
    errors.names?.fr?.message ??
    errors.names?.en?.message ??
    errors.names?.ar?.message;

  const descriptionsError =
    errors.descriptions?.fr?.message ??
    errors.descriptions?.en?.message ??
    errors.descriptions?.ar?.message;

  const isNearThreshold =
    Number.isFinite(watchStock) &&
    Number.isFinite(watchThreshold) &&
    watchThreshold !== undefined &&
    watchStock <= watchThreshold;

  const isSaving = isSubmitting || isCreating || isUpdating;

  /* ─── Helpers ────────────────────────────────────────────────────────────── */
  const handleClose = () => {
    if (!isSaving) {
      closeDrawer();
      setStep(0);
    }
  };

  const toggleCategory = (id: string) => {
    const current = form.getValues('categoryIds') ?? [];
    form.setValue(
      'categoryIds',
      current.includes(id) ? current.filter((c) => c !== id) : [...current, id],
      { shouldDirty: true, shouldValidate: true, shouldTouch: true }
    );
  };

  const goNext = async () => {
    // Validate step 1 fields before going to step 2
    const step1Fields: (keyof ProductFormValues)[] = [
      'names',
      'price',
      'stock',
      'stockStatus',
      'isActive'
    ];
    const valid = await trigger(step1Fields);
    if (!valid) return;
    setDirection(1);
    setStep(1);
  };

  const goPrev = () => {
    setDirection(-1);
    setStep(0);
  };

  /* ─── Submit ─────────────────────────────────────────────────────────────── */
  const onSubmit = async (values: ProductFormValues) => {
    const basePayload = buildProductBasePayload(values);

    if (isEdit && product) {
      const dataUrlCount = (values.images ?? []).filter((u) =>
        u.startsWith('data:')
      ).length;

      const uploaded =
        dataUrlCount > 0 ? await uploadProductImages(imageFiles) : [];
      const images = buildProductImagesPayload({
        product,
        imageUrls: values.images ?? [],
        uploaded,
        genericErrorMessage: i18n.t('errors.genericError')
      });

      const maxQuantityPerOrder =
        typeof values.maxQuantityPerOrder === 'number' &&
        Number.isFinite(values.maxQuantityPerOrder)
          ? values.maxQuantityPerOrder
          : product.maxQuantityPerOrder != null
            ? null
            : undefined;

      await updateProductMutation({
        params: { productId: product.id },
        body: { ...basePayload, maxQuantityPerOrder, images }
      });

      showSuccessNotification(i18n.t('forms.success.updated'));
    } else {
      const images = await uploadProductImages(imageFiles);
      await createProductMutation({ body: { ...basePayload, images } });
      showSuccessNotification(i18n.t('forms.success.created'));
    }

    closeDrawer();
    setStep(0);
  };

  const STEPS = [
    {
      label: i18n.t('products.steps.info'),
      icon: <InfoIcon className="h-3.5 w-3.5" />
    },
    {
      label: i18n.t('products.steps.config'),
      icon: <Cog className="h-3.5 w-3.5" />
    }
  ];

  /* ─── Rendering ──────────────────────────────────────────────────────────── */
  if (!open) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-50 animate-fade-in"
        style={{ background: 'var(--overlay-bg)', backdropFilter: 'blur(4px)' }}
        onClick={handleClose}
      />

      {/* Drawer */}
      <div
        className="fixed inset-y-0 right-0 z-50 w-full max-w-150 flex flex-col animate-slide-in-right bg-(--card)"
        style={{ borderLeft: '1px solid var(--border)' }}
      >
        {/* Header */}
        <div
          className="flex items-start justify-between px-6 pt-6 shrink-0"
          style={{ borderBottom: '1px solid var(--border)' }}
        >
          <div className="flex-1 mr-4">
            <h2 className="text-lg font-semibold text-(--foreground) mb-4">
              {i18n.t(
                isEdit ? 'products.editProduct' : 'products.createProduct'
              )}
            </h2>
          </div>
          <Button
            onClick={handleClose}
            className="text-(--muted-foreground) hover:text-(--foreground) transition-opacity mt-1"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>
        <div className="flex items-center gap-2 px-6 py-4 shrink-0">
          {' '}
          <StepIndicator currentStep={step} steps={STEPS} />
        </div>
        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto overscroll-contain scrollbar-discrete relative">
          <AnimatePresence mode="wait" custom={direction}>
            {step === 0 ? (
              <motion.div
                key="step1"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: 'easeInOut' }}
                className="px-6 py-6 space-y-6"
              >
                {/* Names */}
                <MultiLangInput
                  label={i18n.t('products.name')}
                  required
                  value={{
                    fr: watchNames?.fr ?? '',
                    en: watchNames?.en ?? '',
                    ar: watchNames?.ar ?? ''
                  }}
                  onChange={(val) =>
                    setValue('names', val, {
                      shouldDirty: true,
                      shouldValidate: true,
                      shouldTouch: true
                    })
                  }
                  placeholder={{
                    fr: 'Ex: Chargeur USB-C 65W...',
                    en: 'Ex: USB-C Charger 65W...',
                    ar: 'مثال: شاحن USB-C ...'
                  }}
                  error={nameError}
                />

                {/* Descriptions */}
                <MultiLangRichEditor
                  label={i18n.t('products.description')}
                  value={{
                    fr: watchDescs?.fr ?? '',
                    en: watchDescs?.en ?? '',
                    ar: watchDescs?.ar ?? ''
                  }}
                  onChange={(val) =>
                    setValue('descriptions', val, {
                      shouldDirty: true,
                      shouldTouch: true,
                      shouldValidate: true
                    })
                  }
                  placeholder={{
                    fr: 'Décrivez le produit en français...',
                    en: 'Describe the product in English...',
                    ar: 'صف المنتج بالعربية...'
                  }}
                  maxLength={MAX_DESCRIPTION_LENGTH}
                  error={descriptionsError}
                />

                {/* Active toggle */}
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-(--foreground)">
                    {i18n.t(
                      watchActive ? 'products.active' : 'products.inactive'
                    )}
                  </span>
                  <Switch
                    checked={watchActive}
                    onCheckedChange={(v) =>
                      setValue('isActive', v, { shouldDirty: true })
                    }
                  />
                </div>

                {/* Price + Stock */}
                <div className="grid grid-cols-2 gap-4">
                  <FormFieldWrapper
                    label={`${i18n.t('products.price')} (TND)`}
                    required
                    error={errors.price?.message}
                  >
                    <Input
                      type="number"
                      step={PRICE_STEP}
                      placeholder="0.00"
                      aria-invalid={errors.price ? 'true' : undefined}
                      {...register('price', { valueAsNumber: true })}
                    />
                  </FormFieldWrapper>

                  <FormFieldWrapper
                    label={i18n.t('products.stock')}
                    required
                    error={errors.stock?.message}
                  >
                    <Input
                      type="number"
                      placeholder="0"
                      aria-invalid={errors.stock ? 'true' : undefined}
                      {...register('stock', { valueAsNumber: true })}
                    />
                  </FormFieldWrapper>
                </div>

                {/* Stock Status manuel */}
                <FormFieldWrapper
                  label={i18n.t('products.thresholds.stockStatus')}
                  error={errors.stockStatus?.message}
                  required
                >
                  <div className="flex gap-2 mt-3">
                    {STOCK_STATUS_OPTIONS.map(
                      ({ value, labelKey, activeStyle }) => {
                        const isActive = watchStatus === value;
                        return (
                          <Button
                            key={value}
                            type="button"
                            onClick={() =>
                              setValue('stockStatus', value, {
                                shouldDirty: true,
                                shouldValidate: true
                              })
                            }
                            className="flex-1 py-2 rounded-xl text-xs font-semibold border transition-all duration-200"
                            style={
                              isActive
                                ? activeStyle
                                : {
                                    background: 'transparent',
                                    color: 'var(--muted-foreground)',
                                    borderColor: 'var(--border)'
                                  }
                            }
                          >
                            {i18n.t(labelKey)}
                          </Button>
                        );
                      }
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <Info className="h-3 w-3 text-(--muted-foreground) shrink-0" />
                    <span className="text-[11px] italic text-(--muted-foreground)">
                      {i18n.t('products.stockStatusHint')}
                    </span>
                  </div>
                </FormFieldWrapper>

                {/* Sale unit */}
                <FormFieldWrapper label={i18n.t('products.saleUnit')}>
                  <div className="flex gap-2 mt-3">
                    {([SaleUnit.PIECE, SaleUnit.BOX] as const).map((unit) => {
                      const isActive = watchSaleUnit === unit;
                      return (
                        <Button
                          key={unit}
                          type="button"
                          onClick={() =>
                            setValue('saleUnit', unit, {
                              shouldDirty: true,
                              shouldValidate: true
                            })
                          }
                          className="flex-1 py-2 rounded-xl text-xs font-semibold border transition-all duration-200"
                          style={
                            isActive
                              ? {
                                  background: 'rgba(245,158,11,0.15)',
                                  color: '#F59E0B',
                                  borderColor: 'rgba(245,158,11,0.4)'
                                }
                              : {
                                  background: 'transparent',
                                  color: 'var(--muted-foreground)',
                                  borderColor: 'var(--border)'
                                }
                          }
                        >
                          {i18n.t(
                            unit === SaleUnit.PIECE
                              ? 'products.saleUnitPiece'
                              : 'products.saleUnitBox'
                          )}
                        </Button>
                      );
                    })}
                  </div>
                  <div className="flex items-center gap-1.5 mt-1.5">
                    <Info className="h-3 w-3 text-(--muted-foreground) shrink-0" />
                    <span className="text-[11px] italic text-(--muted-foreground)">
                      {i18n.t('products.saleUnitHint')}
                    </span>
                  </div>
                </FormFieldWrapper>
              </motion.div>
            ) : (
              <motion.div
                key="step2"
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.22, ease: 'easeInOut' }}
                className="px-6 py-6 space-y-6"
              >
                {/* Categories */}
                <FormFieldWrapper
                  label={i18n.t('categories.title')}
                  required
                  error={errors.categoryIds?.message}
                >
                  <div className="flex flex-wrap gap-2 rounded-xl mt-2">
                    {categories.map((cat) => {
                      const isSelected = watchCats?.includes(cat.id);
                      const stateClass = errors.categoryIds
                        ? 'border-(--destructive)/60 text-(--destructive) bg-(--destructive)/10 hover:border-(--destructive)'
                        : isSelected
                          ? 'border-(--primary)/40 text-(--primary) bg-(--primary)/15'
                          : 'border-border text-(--muted-foreground) hover:border-(--primary)/20';

                      return (
                        <Button
                          key={cat.id}
                          type="button"
                          onClick={() => toggleCategory(cat.id)}
                          className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${stateClass}`}
                        >
                          {getLocalizedText({
                            text: cat.categoryDisplayName,
                            language: i18n.language
                          })}
                        </Button>
                      );
                    })}
                  </div>
                </FormFieldWrapper>

                {/* Images */}
                <FormFieldWrapper
                  label="Images"
                  required
                  error={errors.images?.message}
                >
                  <MultiImageUploader
                    value={watchImages || []}
                    onChange={(urls) =>
                      setValue('images', urls, {
                        shouldDirty: true,
                        shouldValidate: true,
                        shouldTouch: true
                      })
                    }
                    onFilesChange={setImageFiles}
                    invalid={Boolean(errors.images)}
                    maxImages={MAX_IMAGES}
                  />
                </FormFieldWrapper>

                {/* ── Seuils ── */}
                <div>
                  <div className="flex items-center gap-2 mb-4">
                    <Settings2 className="h-4 w-4 text-(--muted-foreground)" />
                    <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground)">
                      {i18n.t('products.thresholds.section')}
                    </p>
                  </div>

                  <div className="space-y-5">
                    {/* Low stock threshold */}
                    <FormFieldWrapper
                      label={i18n.t('products.thresholds.lowStockThreshold')}
                      error={errors.lowStockThreshold?.message}
                      required
                    >
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          min={0}
                          step={1}
                          {...register('lowStockThreshold', {
                            valueAsNumber: true
                          })}
                          placeholder="10"
                          className="flex-1"
                        />
                        <span className="shrink-0 inline-flex h-9 items-center rounded-lg bg-(--accent) border border-(--border) px-3 text-xs text-(--accent-foreground)">
                          {i18n.t('products.thresholds.unitLabel')}
                        </span>
                      </div>

                      {isNearThreshold ? (
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <AlertTriangle className="h-3 w-3 text-amber-500 shrink-0" />
                          <span className="text-[11px] text-amber-600">
                            {i18n.t('products.thresholds.lowStockWarning', {
                              stock: watchStock,
                              threshold: watchThreshold
                            })}
                          </span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-1.5 mt-1.5">
                          <Info className="h-3 w-3 text-(--muted-foreground) shrink-0" />
                          <span className="text-[11px] italic text-(--muted-foreground)">
                            {i18n.t('products.thresholds.lowStockHint')}
                          </span>
                        </div>
                      )}
                    </FormFieldWrapper>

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
                          {...register('maxQuantityPerOrder', {
                            valueAsNumber: true
                          })}
                          placeholder="—"
                          className="flex-1"
                        />
                        <span className="shrink-0 inline-flex h-9 items-center rounded-lg bg-(--accent) border border-(--border) px-3 text-xs text-(--accent-foreground)">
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
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        <div
          className="shrink-0 px-6 py-4 flex justify-between items-center bg-(--background)"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          {step === 0 ? (
            <Button
              type="button"
              size="lg"
              variant="outline"
              onClick={handleClose}
              className="rounded-full hover:bg-(--muted-foreground)/20"
            >
              {i18n.t('common.cancel')}
            </Button>
          ) : (
            <Button
              type="button"
              variant="ghost"
              size="lg"
              onClick={goPrev}
              className="rounded-full flex items-center gap-1"
            >
              <ChevronLeft className="h-4 w-4" />
              {i18n.t('common.back')}
            </Button>
          )}

          {step === 0 ? (
            <Button
              type="button"
              size="lg"
              onClick={goNext}
              className="gradient-primary rounded-full shadow-amber font-bold min-w-32 flex items-center gap-1"
            >
              {i18n.t('common.next')}
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button
              type="button"
              size="lg"
              onClick={handleSubmit(onSubmit)}
              disabled={Boolean(isSaving) || (isEdit ? !isDirty : false)}
              className="gradient-primary rounded-full shadow-amber font-bold min-w-35"
            >
              {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
              {i18n.t(isEdit ? 'common.save' : 'products.createProduct')}
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
