/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Package } from 'lucide-react';
import { Switch } from '@shared/components/ui/switch';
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
import {
  showErrorNotification,
  showSuccessNotification
} from '@shared/helpers/show-notification.helper';
import {
  CATEGORY_EMPTY_DEFAULTS,
  buildCategoryEditDefaults,
  buildCategoryPayload
} from '@shared/helpers/category-drawer.helper';
import { useDrawerFormReset } from '@shared/hooks/use-drawer-form-rest';
import { MAX_DESCRIPTION_LENGTH } from '@features/products/components/product-drawer';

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
  const form = useForm<CategoryFormValues>({
    resolver: zodResolver(createCategorySchema(i18n.t)),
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
   const nameError =
    errors.names?.fr?.message ??
    errors.names?.en?.message ??
    errors.names?.ar?.message;

  const descriptionsError =
    errors.descriptions?.fr?.message ??
    errors.descriptions?.en?.message ??
    errors.descriptions?.ar?.message;

  /*********************************HANDLERS************************************ */
  const handleOnClose = () => {
    if (!isSaving) onClose();
  };

  const onSubmit = async (data: CategoryFormValues) => {
    try {
      const payload = buildCategoryPayload(data);
      if (isEdit && category) {
        await updateCategory({
          params: { categoryId: category.id },
          body: payload
        });
      } else {
        await createCategory({ body: payload });
      }
      handleOnClose();
    } catch (err) {
      showErrorNotification(
        err instanceof Error ? err.message : i18n.t('errors.genericError')
      );
    }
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
              shouldValidate: true})
          }
          placeholder={{
            fr: 'Ex: Accessoires, Électronique...',
            en: 'Ex: Accessories, Electronics...',
            ar: 'مثال: إكسسوارات، إلكترونيات...'
          }}
          error={nameError}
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
          error={descriptionsError}
        />

        <div className="flex items-center justify-between gap-4 rounded-xl border border-(--border) bg-(--background) px-4 py-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-(--foreground)">
              {i18n.t('categories.statusTitle')}
            </p>
            <p className="text-xs text-(--muted-foreground)">
              {i18n.t('categories.statusHint')}
            </p>
          </div>
          <Switch
            checked={watchActive}
            onCheckedChange={(isActive) =>
              setValue('isActive', isActive, {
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
