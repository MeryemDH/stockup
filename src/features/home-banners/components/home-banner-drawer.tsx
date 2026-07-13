import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Loader2, X } from 'lucide-react';
import { Button, Input, Switch } from '@shared/components/ui';
import { FormFieldWrapper } from '@shared/components/ui/form-field-wrapper';
import { SingleImageUploader } from '@shared/components/ui/single-image-uploader';
import { useStore } from '@shared/store';
import {
  CloudinaryUploadError,
  uploadHomeBannerImage
} from '@lib/cloudinary';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { useCreateHomeBanner } from '../api/create-home-banner';
import { useUpdateHomeBanner } from '../api/update-home-banner';
import { validateHomeBanner } from '../api/validate-home-banner';
import { HomeBannerTargetType, type HomeBannerNode } from '../types';

type Props = {
  banner?: HomeBannerNode | null;
};

type BannerFormState = {
  title: string;
  imageUrl: string;
  imagePublicId: string;
  isActive: boolean;
  displayOrder: number;
  startAt: string;
  endAt: string;
  targetType: HomeBannerTargetType;
  targetValue: string;
};

const EMPTY_STATE: BannerFormState = {
  title: '',
  imageUrl: '',
  imagePublicId: '',
  isActive: true,
  displayOrder: 0,
  startAt: '',
  endAt: '',
  targetType: HomeBannerTargetType.NONE,
  targetValue: ''
};

const toDateTimeLocal = (value?: string | null) => {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return date.toISOString().slice(0, 16);
};

const toIsoOrUndefined = (value: string) => {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date.toISOString();
};

const getRequestErrorMessage = (error: unknown) => {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === 'string') return error;
  if (error && typeof error === 'object') {
    const maybeError = error as {
      message?: string;
      error?: { message?: string };
    };
    return maybeError.error?.message ?? maybeError.message;
  }
  return undefined;
};

export function HomeBannerDrawer({ banner }: Props) {
  const { i18n } = useTranslation();
  const { drawer, closeDrawer } = useStore();
  const open =
    drawer === 'homeBannerDrawer-new' ||
    drawer?.startsWith('homeBannerDrawer-');
  const isEdit = !!banner;
  const [form, setForm] = useState<BannerFormState>(EMPTY_STATE);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const title = useMemo(
    () => i18n.t(isEdit ? 'homeBanners.edit' : 'homeBanners.new'),
    [i18n, isEdit]
  );

  useEffect(() => {
    if (!open) return;
    setError(null);
    setImageFile(null);
    setForm(
      banner
        ? {
            title: banner.title,
            imageUrl: banner.imageUrl,
            imagePublicId: banner.imagePublicId ?? '',
            isActive: banner.isActive,
            displayOrder: banner.displayOrder,
            startAt: toDateTimeLocal(banner.startAt),
            endAt: toDateTimeLocal(banner.endAt),
            targetType: banner.targetType,
            targetValue: banner.targetValue ?? ''
          }
        : EMPTY_STATE
    );
  }, [open, banner]);

  const { mutateAsync: createBanner, isPending: isCreating } =
    useCreateHomeBanner();
  const { mutateAsync: updateBanner, isPending: isUpdating } =
    useUpdateHomeBanner();

  const isSaving = isSubmitting || isCreating || isUpdating;

  const setValue = <K extends keyof BannerFormState>(
    key: K,
    value: BannerFormState[K]
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const handleClose = () => {
    if (!isSaving) closeDrawer();
  };

  const handleSubmit = async () => {
    setError(null);

    if (!form.title.trim()) {
      setError(i18n.t('forms.validation.required'));
      return;
    }

    if (!form.imageUrl && !imageFile) {
      setError(i18n.t('homeBanners.imageRequired'));
      return;
    }

    const targetType = form.targetType;
    const targetValue =
      targetType === HomeBannerTargetType.NONE
        ? undefined
        : form.targetValue.trim();

    const startAt = toIsoOrUndefined(form.startAt);
    const endAt = toIsoOrUndefined(form.endAt);

    if (
      form.startAt &&
      form.endAt &&
      new Date(form.startAt) > new Date(form.endAt)
    ) {
      setError(i18n.t('homeBanners.invalidDates'));
      return;
    }

    if (targetType !== HomeBannerTargetType.NONE && !targetValue) {
      setError(i18n.t('homeBanners.targetValueRequired'));
      return;
    }

    if (targetType === HomeBannerTargetType.URL && targetValue) {
      try {
        const url = new URL(targetValue);
        if (!['http:', 'https:'].includes(url.protocol)) {
          throw new Error('Invalid protocol');
        }
      } catch {
        setError(i18n.t('homeBanners.invalidTargetUrl'));
        return;
      }
    }

    setIsSubmitting(true);

    try {
      await validateHomeBanner({
        body: {
          startAt,
          endAt,
          targetType,
          targetValue
        }
      });

      let imageUrl = form.imageUrl;
      let imagePublicId = form.imagePublicId || undefined;

      if (imageFile) {
        try {
          const uploaded = await uploadHomeBannerImage(imageFile);
          imageUrl = uploaded.url;
          imagePublicId = uploaded.cloudinaryId;
        } catch (uploadError) {
          if (uploadError instanceof CloudinaryUploadError) {
            setError(
              i18n.t(`homeBanners.uploadErrors.${uploadError.code}`, {
                defaultValue: i18n.t('homeBanners.uploadFailed')
              })
            );
          } else {
            setError(
              getRequestErrorMessage(uploadError) ??
                i18n.t('homeBanners.uploadFailed')
            );
          }
          return;
        }
      }

      const body = {
        title: form.title.trim(),
        imageUrl,
        imagePublicId,
        isActive: form.isActive,
        displayOrder: Number.isFinite(form.displayOrder)
          ? form.displayOrder
          : 0,
        startAt,
        endAt,
        targetType,
        targetValue
      };

      if (isEdit && banner) {
        await updateBanner({ id: banner.id, body });
        showSuccessNotification(i18n.t('homeBanners.updated'));
      } else {
        await createBanner({ body });
        showSuccessNotification(i18n.t('homeBanners.created'));
      }

      closeDrawer();
    } catch (requestError) {
      setError(
        getRequestErrorMessage(requestError) ?? i18n.t('homeBanners.saveFailed')
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!open) return null;

  return (
    <>
      <div
        className="fixed inset-0 z-50 animate-fade-in"
        style={{ background: 'var(--overlay-bg)', backdropFilter: 'blur(4px)' }}
        onClick={handleClose}
      />
      <div
        className="fixed inset-y-0 right-0 z-50 w-full max-w-150 flex flex-col animate-slide-in-right bg-(--card)"
        style={{ borderLeft: '1px solid var(--border)' }}
      >
        <div
          className="flex items-center justify-between px-6 py-5 shrink-0"
          style={{ borderBottom: '1px solid var(--border)' }}
        >
          <h2 className="text-lg font-semibold text-(--foreground)">{title}</h2>
          <Button
            type="button"
            onClick={handleClose}
            className="text-(--muted-foreground) hover:text-(--foreground)"
          >
            <X className="h-5 w-5" />
          </Button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
          <FormFieldWrapper label={i18n.t('homeBanners.title')} required>
            <Input
              value={form.title}
              onChange={(e) => setValue('title', e.target.value)}
              placeholder={i18n.t('homeBanners.titlePlaceholder')}
            />
          </FormFieldWrapper>

          <FormFieldWrapper label={i18n.t('homeBanners.image')} required>
            <SingleImageUploader
              value={form.imageUrl}
              onChange={(url) => setValue('imageUrl', url)}
              onFileChange={setImageFile}
            />
          </FormFieldWrapper>

          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-medium text-(--foreground)">
                {form.isActive
                  ? i18n.t('homeBanners.active')
                  : i18n.t('homeBanners.inactive')}
              </div>
              <div className="text-xs text-(--muted-foreground)">
                {i18n.t('homeBanners.activeHint')}
              </div>
            </div>
            <Switch
              checked={form.isActive}
              onCheckedChange={(checked) => setValue('isActive', checked)}
            />
          </div>

          <FormFieldWrapper label={i18n.t('homeBanners.displayOrder')}>
            <Input
              type="number"
              min={0}
              value={form.displayOrder}
              onChange={(e) =>
                setValue('displayOrder', Number(e.target.value) || 0)
              }
            />
          </FormFieldWrapper>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormFieldWrapper label={i18n.t('homeBanners.startAt')}>
              <Input
                type="datetime-local"
                value={form.startAt}
                onChange={(e) => setValue('startAt', e.target.value)}
              />
            </FormFieldWrapper>
            <FormFieldWrapper label={i18n.t('homeBanners.endAt')}>
              <Input
                type="datetime-local"
                value={form.endAt}
                onChange={(e) => setValue('endAt', e.target.value)}
              />
            </FormFieldWrapper>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <FormFieldWrapper label={i18n.t('homeBanners.targetType')}>
              <select
                className="h-10 w-full rounded-xl border border-(--border) bg-(--background) px-2.5 text-sm text-(--foreground)"
                value={form.targetType}
                onChange={(e) =>
                  setValue('targetType', e.target.value as HomeBannerTargetType)
                }
              >
                {Object.values(HomeBannerTargetType).map((type) => (
                  <option key={type} value={type}>
                    {i18n.t(`homeBanners.targets.${type}`)}
                  </option>
                ))}
              </select>
            </FormFieldWrapper>
            <FormFieldWrapper label={i18n.t('homeBanners.targetValue')}>
              <Input
                value={form.targetValue}
                disabled={form.targetType === HomeBannerTargetType.NONE}
                onChange={(e) => setValue('targetValue', e.target.value)}
                placeholder={i18n.t('homeBanners.targetPlaceholder')}
              />
            </FormFieldWrapper>
          </div>

          {error && (
            <div className="rounded-lg border border-(--destructive)/30 bg-(--destructive)/10 px-3 py-2 text-xs font-medium text-(--destructive)">
              {error}
            </div>
          )}
        </div>

        <div
          className="shrink-0 px-6 py-4 flex justify-between items-center bg-(--background)"
          style={{ borderTop: '1px solid var(--border)' }}
        >
          <Button
            type="button"
            size="lg"
            variant="outline"
            onClick={handleClose}
            className="rounded-full"
          >
            {i18n.t('common.cancel')}
          </Button>
          <Button
            type="button"
            size="lg"
            disabled={isSaving}
            onClick={handleSubmit}
            className="gradient-primary rounded-full shadow-amber font-bold min-w-32"
          >
            {isSaving && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {i18n.t(isEdit ? 'common.save' : 'common.create')}
          </Button>
        </div>
      </div>
    </>
  );
}
