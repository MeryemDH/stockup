/* -------------------------------------------------------------------------- */
/*                                    Dependencies                                   */
/* -------------------------------------------------------------------------- */

import { useCallback, useEffect, useMemo } from 'react';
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
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import {
  CATEGORY_EMPTY_DEFAULTS,
  buildCategoryEditDefaults,
  buildCategoryPayload
} from '@shared/helpers/category-drawer.helper';

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

type CategoryDrawerProps = {
  opened: boolean;
  onClose: () => void;
  category?: CategoryNode | null;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function CategoryDrawer({
  opened,
  onClose,
  category
}: CategoryDrawerProps) {
  const { i18n } = useTranslation();
  const isEdit = !!category;

  const schema = useMemo(() => createCategorySchema(i18n.t), [i18n]);

  const {
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
    reset,
    watch,
    setValue
  } = useForm<CategoryFormValues>({
    resolver: zodResolver(schema),
    defaultValues: CATEGORY_EMPTY_DEFAULTS
  });

  /************************************HOOKS****************************************/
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

  const isSaving = isSubmitting || isCreating || isUpdating;

  useEffect(() => {
    if (!opened) {
      const timer = setTimeout(() => reset(CATEGORY_EMPTY_DEFAULTS), 300);
      return () => clearTimeout(timer);
    }
    if (category) {
      reset(buildCategoryEditDefaults(category));
    }
  }, [opened, category, reset]);

  const watchActive = watch('isActive');
  const watchNames = watch('names');
  const watchDescriptions = watch('descriptions');

  /************************************CALLBACKS****************************************/
  const guardedClose = useCallback(() => {
    if (!isSaving) onClose();
  }, [isSaving, onClose]);

  const onSubmit = useCallback(
    async (data: CategoryFormValues) => {
      const payload = buildCategoryPayload(data);

      if (isEdit && category) {
        await updateCategory({
          params: { categoryId: category.id },
          body: payload
        });
      } else {
        await createCategory({ body: payload });
      }

      guardedClose();
    },
    [isEdit, category, createCategory, updateCategory, guardedClose]
  );
  /************************************RENDERING****************************************/
  return (
    <FormDrawer
      open={opened}
      onClose={guardedClose}
      title={
        isEdit
          ? i18n.t('categories.editCategory')
          : i18n.t('categories.createCategory')
      }
      width="lg"
      isSubmitting={isSaving}
      isDirty={isEdit ? isDirty : undefined}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={
        isEdit ? i18n.t('common.save') : i18n.t('categories.createCategory')
      }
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
            setValue('names', val, { shouldDirty: true, shouldValidate: true })
          }
          placeholder={{
            fr: 'Ex: Accessoires, Électronique...',
            en: 'Ex: Accessories, Electronics...',
            ar: 'مثال: إكسسوارات، إلكترونيات...'
          }}
          error={{
            fr: errors.names?.fr?.message,
            en: errors.names?.en?.message,
            ar: errors.names?.ar?.message
          }}
        />

        <MultiLangRichEditor
          label={i18n.t('categories.description')}
          required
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
          maxLength={255}
          error={{
            fr: errors.descriptions?.fr?.message,
            en: errors.descriptions?.en?.message,
            ar: errors.descriptions?.ar?.message
          }}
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
