/* -------------------------------------------------------------------------- */
/*                              Dependencies                                  */
/* -------------------------------------------------------------------------- */
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Input } from '@shared/components/ui/input';
import { Label } from '@shared/components/ui/label';
import { SubmitButton } from '@shared/components/ui/submit-button';
import { useSession } from '@shared/hooks/use-session';
import {
  useUpdateCredentials,
} from '@features/profile/api/update-credentials';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import { Lock } from 'lucide-react';
import { updateInfoSchema, type UpdateInfoFormValues } from '@shared/schemas/profile-forms.schema';
 


/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function InfoTab() {
  const { i18n } = useTranslation();
  const { user } = useSession();

  /* ----------------------------- Form -------------------------------- */
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<UpdateInfoFormValues>({
    resolver: zodResolver(updateInfoSchema()),
    defaultValues: { username: user?.username ?? '' }
  });
/* ----------------------------- Hooks -------------------------------- */
  useEffect(() => {
    if (user?.username) reset({ username: user.username });
  }, [user?.username]);


  /* ----------------------------- Mutations --------------------------------- */
  const { mutate: updateCredentials, isPending } = useUpdateCredentials({
    mutationConfig: {
      onSuccess: () =>
        showSuccessNotification(i18n.t('common.success'))
    }
  });

/* -------------------------------- handlers -------------------------------- */
  const OnSubmit = (values: UpdateInfoFormValues) => {
    if (values.username?.trim() === user?.username) return;
    updateCredentials({ username: values.username });
  };

  return (
    <form onSubmit={handleSubmit(OnSubmit)} className="space-y-4 mt-5">
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="space-y-2">
          <Label>{i18n.t('profile.username')}</Label>
          <Input
            {...register('username')}
            className="h-10 rounded-xl bg-(--background) text-sm"
            placeholder={i18n.t('profile.usernamePlaceholder')}
          />
          {errors.username && (
            <p className="text-sm text-(--destructive)">
              {errors.username.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label>{i18n.t('profile.email')}</Label>
          <div className="relative">
            <Input
              className="h-10 rounded-xl bg-(--background) text-sm"
              value={user?.email ?? ''}
              placeholder={i18n.t('profile.emailPlaceholder')}
              readOnly
            />
            <Lock className="absolute right-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-(--muted-foreground)" />
          </div>
        </div>
      </div>

      <SubmitButton
        label={isPending ? i18n.t('common.loading') : i18n.t('common.save')}
      />
    </form>
  );
}
