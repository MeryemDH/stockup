/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Clock } from 'lucide-react';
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
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

type customNotificationDrawerProps = {
  notification?: CustomNotificationNode | null;
  viewMode?: boolean;
  repeatMode?: boolean;
};

export function CustomNotificationDrawer({
  notification = null,
  viewMode = false,
  repeatMode = false
}: customNotificationDrawerProps) {
  const { i18n } = useTranslation();
  const { drawer, closeDrawer } = useStore();
  const open = drawer?.startsWith('customNotifDrawer-') ?? false;
  const isEdit = !!notification && !viewMode && !repeatMode;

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
        ? buildNotifEditDefaults(notification, { clearSchedule: repeatMode })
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

  const titles = watch('titles') ?? { fr: '', ar: '' };
  const descriptions = watch('descriptions') ?? { fr: '', ar: '' };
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

  const titleError = errors.titles?.fr?.message ?? errors.titles?.ar?.message;

  const descError =
    errors.descriptions?.fr?.message ?? errors.descriptions?.ar?.message;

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
          : repeatMode
            ? i18n.t('customNotifications.repeat')
            : isEdit
              ? i18n.t('customNotifications.edit')
              : i18n.t('customNotifications.create')
      }
      width="xl"
      isSubmitting={isSaving}
      isDirty={isEdit ? isDirty : undefined}
      onSubmit={handleSubmit(onSubmit)}
      submitLabel={
        isEdit
          ? i18n.t('common.save')
          : repeatMode
            ? i18n.t('customNotifications.scheduleRepeat')
            : i18n.t('customNotifications.new')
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
            ar: 'صف إشعارك بالعربية...'
          }}
          maxLength={255}
          error={descError}
          readOnly={viewMode}
        />
      </div>
      {/* Image */}
      <Label className="mt-4 mb-4">{i18n.t('customNotifications.image')}</Label>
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
    </FormDrawer>
  );
}
