/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useForm } from 'react-hook-form';
import { useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Package, Star, Sparkles } from 'lucide-react';
import { Badge } from '@shared/components/ui/badge';
import { FormDrawer } from '@shared/components/ui/form-drawer';
import { MultiLangInput } from '@shared/components/ui/multi-lang-input';
import { MultiLangRichEditor } from '@shared/components/ui/multi-lang-rich';
import {
  CategoryFormValues,
  createCategorySchema
} from '@shared/schemas/category-form-values.schema';
import { useCreateCategories } from '../api/create-categories';
import { useUpdateCategories } from '../api/update-categories';
import { CategoryNode } from '../types';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import {
  CATEGORY_EMPTY_DEFAULTS,
  buildCategoryEditDefaults,
  buildCategoryPayload
} from '@shared/helpers/category-drawer.helper';
import { useDrawerFormReset } from '@shared/hooks/use-drawer-form-reset';
import { MAX_DESCRIPTION_LENGTH } from '@features/products/components/product-drawer';
import { StatusToggle } from '@shared/components/ui/status-toggle';
import { Switch } from '@shared/components/ui/switch';
import { SingleImageUploader } from '@shared/components/ui/single-image-uploader';
import { uploadCategoryIcon } from '@lib/cloudinary';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */
type CategoryDrawerProps = {
  opened: boolean;
  onClose: () => void;
  category?: CategoryNode | null;
};

/* -------------------------------------------------------------------------- */
/*                               Component                                    */
/* -------------------------------------------------------------------------- */
export function CategoryDrawer({
  opened,
  onClose,
  category
}: CategoryDrawerProps) {
  const { i18n } = useTranslation();

  const isEdit = !!category;
  const [iconFile, setIconFile] = useState<File | null>(null);

  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(createCategorySchema()),
    defaultValues: CATEGORY_EMPTY_DEFAULTS,
    mode: 'onChange'
  });

  const {
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
    watch,
    setValue
  } = form;

  /*************************************HOOKS************************************* */
  const { mutateAsync: createCategory, isPending: isCreating } =
    useCreateCategories({
      mutationConfig: {
        onSuccess: () =>
          showSuccessNotification(i18n.t('forms.success.created'))
      }
    });

  const { mutateAsync: updateCategory, isPending: isUpdating } =
    useUpdateCategories({
      mutationConfig: {
        onSuccess: () =>
          showSuccessNotification(i18n.t('forms.success.updated'))
      }
    });

  useDrawerFormReset({
    open: opened,
    form,
    defaultValues: CATEGORY_EMPTY_DEFAULTS,
    editValues: category ? buildCategoryEditDefaults(category) : null,
    resetKey: category?.id ?? null
  });

  const isSaving = isSubmitting || isCreating || isUpdating;
  const watchActive = watch('isActive');
  const watchNames = watch('names');
  const watchDescriptions = watch('descriptions');
  const watchPopular = watch('isPopular');
  const watchNew = watch('isNew');
  const watchIconUrl = watch('iconUrl');

  const nameErrors = {
    fr: errors.names?.fr?.message,
    en: errors.names?.en?.message,
    ar: errors.names?.ar?.message
  };

  /*********************************HANDLERS************************************ */
  const handleOnClose = () => {
    if (!isSaving) onClose();
  };

  const onSubmit = async (data: CategoryFormValues) => {
    let iconUrl = data.iconUrl;
    let iconCloudinaryId = data.iconCloudinaryId;

    if (iconFile) {
      const uploaded = await uploadCategoryIcon(iconFile);
      iconUrl = uploaded.url;
      iconCloudinaryId = uploaded.cloudinaryId;
    }

    const payload = buildCategoryPayload({
      ...data,
      iconUrl,
      iconCloudinaryId
    });
    if (isEdit && category) {
      await updateCategory({
        params: { categoryId: category.id },
        body: payload
      });
    } else {
      await createCategory({ body: payload });
    }
    handleOnClose();
  };

  return (
    /******************************** RENDERING ******************************* */
    <FormDrawer
      open={opened}
      onClose={handleOnClose}
      title={i18n.t(
        isEdit ? 'categories.editCategory' : 'categories.createCategory'
      )}
      width="lg"
      isSubmitting={isSaving}
      isDirty={isEdit ? isDirty : undefined}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={i18n.t(isEdit ? 'common.save' : 'categories.createCategory')}
    >
      <div className="space-y-4">
        <MultiLangInput
          label={i18n.t('categories.name')}
          required
          value={{
            fr: watchNames?.fr ?? '',
            en: watchNames?.en ?? '',
            ar: watchNames?.ar ?? ''
          }}
          onChange={(val) =>
            setValue('names', val, {
              shouldDirty: true,
              shouldTouch: true,
              shouldValidate: true
            })
          }
          placeholder={{
            fr: 'Ex: Accessoires, Électronique...',
            en: 'Ex: Accessories, Electronics...',
            ar: 'مثال: إكسسوارات، إلكترونيات...'
          }}
          error={nameErrors}
        />

        <MultiLangRichEditor
          label={i18n.t('categories.description')}
          value={{
            fr: watchDescriptions?.fr ?? '',
            en: watchDescriptions?.en ?? '',
            ar: watchDescriptions?.ar ?? ''
          }}
          onChange={(description) =>
            setValue('descriptions', description, {
              shouldDirty: true,
              shouldValidate: true
            })
          }
          placeholder={{
            fr: 'Description de la catégorie...',
            en: 'Category description...',
            ar: 'وصف الفئة...'
          }}
          maxLength={MAX_DESCRIPTION_LENGTH}
        />

        {/* Icon upload */}
        <div>
          <p className="text-sm font-medium text-(--foreground) mb-2">
            {i18n.t('categories.icon')}
          </p>
          <SingleImageUploader
            value={watchIconUrl ?? ''}
            onChange={(url) => setValue('iconUrl', url, { shouldDirty: true })}
            onFileChange={(file) => setIconFile(file)}
          />
        </div>
        <StatusToggle
          checked={watchActive}
          onCheckedChange={(val) =>
            setValue('isActive', val, {
              shouldDirty: true,
              shouldValidate: true
            })
          }
          titleKey="common.statusTitle"
          hintKey="common.statusHint"
        />
        <div className="flex items-center justify-between rounded-xl bg-amber-500/10 border border-(--border) px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 flex items-center justify-center rounded-xl bg-(--primary)">
              <Star className="h-4 w-4 text-[#fef3c6] fill-[#fef3c6]" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-(--foreground)">
                {i18n.t('categories.popular')}
              </span>
              <span className="text-xs text-(--muted-foreground)">
                {i18n.t('categories.popularHint')}
              </span>
            </div>
          </div>
          <Switch
            checked={watchPopular ?? false}
            onCheckedChange={(val) =>
              setValue('isPopular', val, {
                shouldDirty: true,
                shouldValidate: true
              })
            }
          />
        </div>

        <div className="flex items-center justify-between rounded-xl bg-emerald-500/10 border border-(--border) px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 flex items-center justify-center rounded-xl bg-emerald-500">
              <Sparkles className="h-4 w-4 text-white" />
            </div>
            <div className="flex flex-col gap-0.5">
              <span className="text-sm font-semibold text-(--foreground)">
                {i18n.t('categories.new')}
              </span>
              <span className="text-xs text-(--muted-foreground)">
                {i18n.t('categories.newHint')}
              </span>
            </div>
          </div>
          <Switch
            checked={watchNew ?? false}
            className="data-[state=checked]:bg-emerald-500 focus-visible:ring-emerald-400/50"
            onCheckedChange={(val) =>
              setValue('isNew', val, {
                shouldDirty: true,
                shouldValidate: true
              })
            }
          />
        </div>
        {isEdit && category && (
          <div>
            <div className="h-px bg-(--border) opacity-50" />
            <div className="flex items-center justify-between gap-3 pt-3.5">
              <div className="flex items-center gap-1.5">
                <Package className="h-4 w-4 text-(--foreground)" />
                <label className="text-sm font-semibold text-(--foreground)">
                  {i18n.t('categories.linkedProducts')}
                </label>
              </div>
              <Badge className="bg-(--active-badge) text-(--primary) border-0 h-6 px-3">
                {category.productsCount ?? 0} {i18n.t('categories.products')}
              </Badge>
            </div>
          </div>
        )}
      </div>
    </FormDrawer>
  );
}
