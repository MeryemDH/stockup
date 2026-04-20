/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import type { ProductNode } from '../types';
import {
  Button,
  FormDrawer,
  Input,
  MultiLangInput,
  MultiLangRichEditor,
  StockBadge,
  Switch
} from '@shared/components/ui';
import { FormFieldWrapper } from '@shared/components/ui/form-field-wrapper';
import { MultiImageUploader } from '@shared/components/ui/multi-image-uploader';
import { useGetCategories } from '@features/categories/api/get-categories';
import { useCreateProducts } from '../api/create-products';
import { useUpdateProducts } from '../api/update-products';
import { uploadProductImages } from '@lib/cloudinary';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import {
  showSuccessNotification
} from '@shared/helpers/show-notification.helper';
import {
  createProductSchema,
  type ProductFormValues
} from '../../../shared/schemas/product-form-values.schema';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useStore } from '@shared/store';
import {
  buildProductBasePayload,
  buildProductEditDefaults,
  buildProductImagesPayload,
  PRODUCT_EMPTY_DEFAULTS
} from '@shared/helpers/product-drawer.helper';
import { useDrawerFormReset } from '@shared/hooks/use-drawer-form-rest';
import { ProductThresholdsSection } from '@shared/components/ui/product-thresholds-section';
import { Package } from 'lucide-react';
import getStockStatus from '@shared/helpers/get-stock-status.helper';

/* -------------------------------------------------------------------------- */
/*                                Constants                                  */
/* -------------------------------------------------------------------------- */
const PRICE_STEP = '0.01';
const CATEGORIES_LIMIT = 10000;
const MAX_IMAGES = 5;
export const MAX_DESCRIPTION_LENGTH = 255;


/* -------------------------------------------------------------------------- */
/*                                Types                                      */
/* -------------------------------------------------------------------------- */
type ProductDrawerProps = {
  product?: ProductNode | null;
};

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */
export function ProductDrawer({ product }: ProductDrawerProps) {
  const { i18n } = useTranslation();
  const { drawer, closeDrawer } = useStore();
  const open = drawer?.startsWith('productDrawer') ?? false;
  const isEdit = !!product;
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const form = useForm<ProductFormValues>({
    resolver: zodResolver(createProductSchema(i18n.t)),
    defaultValues: PRODUCT_EMPTY_DEFAULTS,
    mode: 'onChange'
  });

  /**
   * Automatically resets the form:
   * - open = true → inject edit values
   * - open = false → reset to defaults
   */
  useDrawerFormReset({
    open,
    form,
    defaultValues: PRODUCT_EMPTY_DEFAULTS,
    editValues: product ? buildProductEditDefaults(product) : null,
    resetKey: product?.id ?? null
  });
  /**
   * Toggle a category in the form values.
   * @param {string} id The category id to toggle.
   */
  const toggleCategory = (id: string) => {
    const current = form.getValues('categoryIds') ?? [];
    form.setValue(
      'categoryIds',
      current.includes(id) ? current.filter((c) => c !== id) : [...current, id],
      { shouldDirty: true, shouldValidate: true, shouldTouch: true }
    );
  };
  const {
    register,
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
    watch,
    setValue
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

  /* ---------------------------------------------------------------------- */
  /* Reactive form values (live UI sync)                                  */
  /* ---------------------------------------------------------------------- */
  const watchStock = watch('stock');
  const watchImages = watch('images');
  const watchCats = watch('categoryIds');
  const watchActive = watch('isActive');
  const watchNames = watch('names');
  const watchDescs = watch('descriptions');
   

  const nameError =
    errors.names?.fr?.message ??
    errors.names?.en?.message ??
    errors.names?.ar?.message;

  const descriptionsError =
    errors.descriptions?.fr?.message ??
    errors.descriptions?.en?.message ??
    errors.descriptions?.ar?.message;

  const showStockBadge = Number.isFinite(watchStock) && watchStock >= 0;
  const isSaving = isSubmitting || isCreating || isUpdating;

  const handleClose = () => {
    if (!isSaving) closeDrawer();
  };

  const onSubmit = async (values: ProductFormValues) => {
      const basePayload = buildProductBasePayload(values);

      if (isEdit && product) {
        const uploaded =
          imageFiles.length > 0 ? await uploadProductImages(imageFiles) : [];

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
          body: {
            ...basePayload,
            maxQuantityPerOrder,
            images
          }
        });

        showSuccessNotification(i18n.t('forms.success.updated'));
      } else {
        const images = await uploadProductImages(imageFiles);

        await createProductMutation({
          body: {
            ...basePayload,
            images
          }
        });

        showSuccessNotification(i18n.t('forms.success.created'));
      }

      closeDrawer();
    
  };

  return (
    <FormDrawer
      open={open}
      onClose={handleClose}
      title={i18n.t(isEdit ? 'products.editProduct' : 'products.createProduct')}
      width="lg"
      isSubmitting={isSaving}
      isDirty={isEdit ? isDirty : undefined}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={i18n.t(isEdit ? 'common.save' : 'products.createProduct')}
    >
      <div className="flex items-center gap-2 mb-2">
        <Package className="h-4 w-4 text-(--muted-foreground)" />
        <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground)">
          {i18n.t('products.info')}
        </p>
      </div>
      {/* Names + Descriptions + Active toggle */}
      <div className="space-y-4">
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

        <div className="flex items-center justify-between">
          <span className="text-sm font-medium text-(--foreground)">
            {i18n.t(watchActive ? 'products.active' : 'products.inactive')}
          </span>
          <Switch
            checked={watchActive}
            onCheckedChange={(v) =>
              setValue('isActive', v, { shouldDirty: true })
            }
          />
        </div>
      </div>

      {/* Price + Stock */}
      <div className="grid grid-cols-2 gap-4 mt-6">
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

      {showStockBadge && (
        <div className="mt-2">
          <StockBadge
            stock={watchStock}
            stockStatus={getStockStatus(watchStock)}
            showCount={false}
          />
        </div>
      )}

      {/* Categories */}
      <div className="mt-6">
        <FormFieldWrapper
          label={i18n.t('categories.title')}
          required
          error={errors.categoryIds?.message}
        >
          <div className="flex flex-wrap gap-2 rounded-xl mt-4">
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
      </div>

      {/* Images */}
      <div className="mt-6">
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
      </div>

      <ProductThresholdsSection register={register} errors={errors} />
    </FormDrawer>
  );
}
