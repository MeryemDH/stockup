import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Bell, Clock } from 'lucide-react';
import {
  FormDrawer,
  Label,
  MultiLangInput,
  MultiLangRichEditor
} from '@shared/components/ui';
import { InlineDateTimePicker } from '@shared/components/ui/date-time-picker';
import { SingleImageUploader } from '@shared/components/ui/single-image-uploader';
import { useStore } from '@shared/store';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { uploadNotificationImage } from '@lib/cloudinary';
import {
  customNotifSchema,
  type CustomNotifFormValues,
  CUSTOM_NOTIF_DEFAULTS,
  buildNotifEditDefaults,
  buildNotifPayload
} from '@shared/helpers/custom-notif-drawer.helper';
import { useCreateCustomNotification } from '../api/create-custom-notification';
import { useUpdateCustomNotification } from '../api/update-custom-notification';
import type { CustomNotificationNode } from '../types';

/* -------------------------------------------------------------------------- */
/*                               Sub-components                               */
/* -------------------------------------------------------------------------- */

const SectionLabel = ({ children }: { children: React.ReactNode }) => (
  <p className="text-[10px] font-semibold uppercase tracking-[1px] text-(--muted-foreground) mb-3 mt-6">
    {children}
  </p>
);

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

type Props = {
  notification?: CustomNotificationNode | null;
  viewMode?: boolean;
};

export function CustomNotificationDrawer({
  notification = null,
  viewMode = false
}: Props) {
  const { i18n } = useTranslation();
  const { drawer, closeDrawer } = useStore();
  const open = drawer?.startsWith('customNotifDrawer-') ?? false;
  const isEdit = !!notification && !viewMode;

  const [imageFile, setImageFile] = useState<File | null>(null);

  const {
    handleSubmit,
    formState: { errors, isDirty, isSubmitting },
    reset,
    watch,
    setValue
  } = useForm<CustomNotifFormValues>({
    resolver: zodResolver(customNotifSchema),
    defaultValues: CUSTOM_NOTIF_DEFAULTS
  });

  useEffect(() => {
    if (!open) {
      setTimeout(() => {
        reset(CUSTOM_NOTIF_DEFAULTS);
        setImageFile(null);
      }, 300);
      return;
    }
    reset(
      notification
        ? buildNotifEditDefaults(notification)
        : CUSTOM_NOTIF_DEFAULTS
    );
    setImageFile(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, notification]);

  /* ─── Mutations ─────────────────────────────────────────────────────────── */

  const { mutateAsync: createNotif, isPending: isCreating } =
    useCreateCustomNotification({
      mutationConfig: {
        onSuccess: () =>
          showSuccessNotification(i18n.t('customNotifications.created'))
      }
    });

  const { mutateAsync: updateNotif, isPending: isUpdating } =
    useUpdateCustomNotification({
      mutationConfig: {
        onSuccess: () =>
          showSuccessNotification(i18n.t('customNotifications.updated'))
      }
    });

  /* ─── Watchers ───────────────────────────────────────────────────────────── */

  const titles = watch('titles') ?? { fr: '', en: '', ar: '' };
  const descriptions = watch('descriptions') ?? { fr: '', en: '', ar: '' };
  const imageUrl = watch('imageUrl') ?? '';
  const scheduledAt = watch('scheduledAt') ?? '';

  /* ─── Submit ─────────────────────────────────────────────────────────────── */

  const onSubmit = async (values: CustomNotifFormValues) => {
    let finalImageUrl: string | undefined = values.imageUrl || undefined;

    if (imageFile) {
      finalImageUrl = await uploadNotificationImage(imageFile);
    }

    const body = buildNotifPayload(values, finalImageUrl);

    if (isEdit && notification) {
      await updateNotif({ id: notification.id, body });
    } else {
      await createNotif({ body });
    }

    closeDrawer();
  };

  /* ─── Derived ────────────────────────────────────────────────────────────── */

  const isSaving = isSubmitting || isCreating || isUpdating;

  const titleError =
    errors.titles?.fr?.message ??
    errors.titles?.en?.message ??
    errors.titles?.ar?.message;

  const descError =
    errors.descriptions?.fr?.message ??
    errors.descriptions?.en?.message ??
    errors.descriptions?.ar?.message;

  const previewTitle = (titles.fr || titles.en || '').trim();
  const previewDesc = (descriptions.fr || descriptions.en || '')
    .replace(/<[^>]*>/g, '')
    .replace(/&nbsp;/g, ' ')
    .trim();

  const minDateTime = (() => {
    const d = new Date(Date.now() + 60_000);
    const p = (n: number) => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}T${p(d.getHours())}:${p(d.getMinutes())}`;
  })();

  /* ─── Render ─────────────────────────────────────────────────────────────── */

  return (
    <FormDrawer
      open={open}
      onClose={closeDrawer}
      title={
        viewMode
          ? i18n.t('customNotifications.view')
          : isEdit
            ? i18n.t('customNotifications.edit')
            : i18n.t('customNotifications.create')
      }
      width="xl"
      isSubmitting={isSaving}
      isDirty={isEdit ? isDirty : undefined}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={
        isEdit ? i18n.t('common.save') : i18n.t('customNotifications.new')
      }
      hideFooter={viewMode}
    >
      <div className="space-y-4">
        <MultiLangInput
          label={i18n.t('customNotifications.titleField')}
          required
          value={titles}
          onChange={(val) =>
            setValue('titles', val, { shouldDirty: true, shouldValidate: true })
          }
          placeholder={{
            fr: 'Ex: 🎉 Nouvelle promotion disponible !',
            en: 'Ex: 🎉 New promotion available!',
            ar: 'مثال: 🎉 عرض جديد متاح!'
          }}
          error={titleError}
          readOnly={viewMode}
        />

        <MultiLangRichEditor
          label={i18n.t('customNotifications.descriptionField')}
          value={descriptions}
          onChange={(val) =>
            setValue('descriptions', val, {
              shouldDirty: true,
              shouldValidate: true
            })
          }
          placeholder={{
            fr: 'Décrivez votre notification en français...',
            en: 'Describe your notification in English...',
            ar: 'صف إشعارك بالعربية...'
          }}
          maxLength={255}
          error={descError}
          readOnly={viewMode}
        />
      </div>
      {/* Image */}
      <Label required className="mt-4 mb-4">
        {i18n.t('customNotifications.image')}
      </Label>
      <div className={viewMode ? 'pointer-events-none opacity-70' : undefined}>
        <SingleImageUploader
          value={imageUrl}
          onChange={(url) => setValue('imageUrl', url, { shouldDirty: true })}
          onFileChange={setImageFile}
        />
      </div>

      {/* Scheduled at */}
      <Label required className="mt-4 mb-4">
        {i18n.t('customNotifications.scheduledAt')}{' '}
      </Label>
      <div className={viewMode ? 'pointer-events-none opacity-70' : undefined}>
        <InlineDateTimePicker
          value={scheduledAt}
          onChange={(val) =>
            setValue('scheduledAt', val, {
              shouldValidate: true,
              shouldDirty: true
            })
          }
          minDateTime={minDateTime}
          error={errors.scheduledAt?.message}
        />
      </div>

      {scheduledAt && !errors.scheduledAt && (
        <div
          className="mt-2 px-3 py-2 rounded-lg flex items-center gap-2"
          style={{
            background: 'var(--badge-active-bg)',
            border: '1px solid var(--badge-active-border)'
          }}
        >
          <Clock
            className="h-3.5 w-3.5 shrink-0"
            style={{ color: 'var(--primary)' }}
          />
          <span className="text-xs" style={{ color: 'var(--primary)' }}>
            {i18n.t('customNotifications.sendPreview')}:{' '}
            <strong>
              {new Date(scheduledAt).toLocaleDateString(i18n.language, {
                weekday: 'long',
                day: '2-digit',
                month: 'long',
                year: 'numeric'
              })}
              {` ${i18n.t('datePicker.at')} `}
              {new Date(scheduledAt).toLocaleTimeString(i18n.language, {
                hour: '2-digit',
                minute: '2-digit'
              })}
            </strong>
          </span>
        </div>
      )}

      {/* Preview */}
      {(previewTitle || previewDesc) && (
        <>
          <SectionLabel>{i18n.t('customNotifications.preview')}</SectionLabel>
          <div
            className="rounded-lg p-3 flex gap-3 items-start"
            style={{
              background: 'var(--muted)',
              border: '1px solid var(--border)'
            }}
          >
            <div className="h-10 w-10 rounded-[10px] shrink-0 overflow-hidden flex items-center justify-center gradient-primary">
              {imageUrl ? (
                <img
                  src={imageUrl}
                  className="w-full h-full object-cover"
                  alt=""
                  onError={(e) => {
                    (e.currentTarget as HTMLImageElement).style.display =
                      'none';
                  }}
                />
              ) : (
                <Bell
                  className="h-5 w-5"
                  style={{ color: 'var(--primary-foreground)' }}
                />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <p className="font-bold text-[13px] text-(--foreground) truncate m-0">
                  {previewTitle ||
                    i18n.t('customNotifications.titlePlaceholder')}
                </p>
                <span className="text-[10px] text-(--muted-foreground) shrink-0">
                  {i18n.t('customNotifications.now')}
                </span>
              </div>
              <p className="text-[12px] text-(--muted-foreground) mt-0.5 line-clamp-2 leading-snug">
                {previewDesc ||
                  i18n.t('customNotifications.descriptionPlaceholder')}
              </p>
            </div>
          </div>
          <p className="text-[11px] text-(--muted-foreground) mt-1.5 italic">
            {i18n.t('customNotifications.previewNote')}
          </p>
        </>
      )}
    </FormDrawer>
  );
}
