/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { PasswordInput } from '@shared/components/ui/password-input';
import { PasswordStrengthBar } from '../../../../shared/components/ui/password-strength-bar';
import { Label } from '@shared/components/ui';
import { SubmitButton } from '@shared/components/ui/submit-button';
import { useSession } from '@shared/hooks/use-session';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';
import {
  useUpdateCredentials,} from '@features/profile/api/update-credentials';
import { useStore } from '@shared/store';
import { useNavigate } from '@tanstack/react-router';
import {
  updateSecuritySchema,
  UpdateSecurityFormValues
} from '@shared/schemas/profile-forms.schema';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function SecurityTab() {
  const { i18n } = useTranslation();
  const { user } = useSession();
  const { signOut } = useStore();
  const navigate = useNavigate();

  /* ----------------------------- Form -------------------------------- */
  const {
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<UpdateSecurityFormValues>({
    resolver: zodResolver(updateSecuritySchema()),
    defaultValues: { newPassword: '', confirmPassword: '' }
  });

  const newPw = watch('newPassword');
  const confirmPw = watch('confirmPassword');

  /* ----------------------------- Mutations --------------------------------- */
  const { mutate: updateCredentials, isPending } = useUpdateCredentials({
    mutationConfig: {
      onSuccess: async () => {
        showSuccessNotification(i18n.t('profile.passwordUpdated'));
        await signOut();
        navigate({ to: '/sign-in' });
      }
    }
  });

  /* -------------------------------- Submit -------------------------------- */
  const onSubmit = (values: UpdateSecurityFormValues) => {
    if (!user?.username) return;
    updateCredentials({
      username: user.username,
      newPassword: values.newPassword
    });
  };

  /* ******************************** RENDERING ******************************* */
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-5">
      <div className="grid grid-cols-2 gap-4 mb-5">
        <div className="space-y-2">
          <Label required>{i18n.t('profile.newPassword')}</Label>
          <PasswordInput
            value={newPw ?? ''}
            onChange={(val) =>
              setValue('newPassword', val, { shouldValidate: true })
            }
            onConfirmSync={(val) =>
              setValue('confirmPassword', val, { shouldValidate: true })
            }
            placeholder={i18n.t('password.placeholder')}
            showGenerate
          />
          {newPw && <PasswordStrengthBar password={newPw} />}
          {errors.newPassword && (
            <p className="text-sm text-(--destructive)">
              {errors.newPassword.message}
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Label required>{i18n.t('profile.confirmPassword')}</Label>
          <PasswordInput
            value={confirmPw ?? ''}
            onChange={(val) =>
              setValue('confirmPassword', val, { shouldValidate: true })
            }
            placeholder={i18n.t('password.confirmPlaceholder')}
            showGenerate={false}
          />
          {errors.confirmPassword && (
            <p className="text-sm text-(--destructive)">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
      </div>

      <SubmitButton
        label={
          isPending
            ? i18n.t('common.loading')
            : i18n.t('profile.changePassword')
        }
      />
    </form>
  );
}
