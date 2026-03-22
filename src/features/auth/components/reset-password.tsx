/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useCallback, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { useSearch } from '@tanstack/react-router';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Input } from '@shared/components/ui/input';
import { Button } from '@shared/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@shared/components/ui/form';
import {
  ResetPasswordInput,
  resetPasswordInputSchema,
  useResetPasswordMutation
} from '../api/reset-password';
import { showSuccessNotification } from '@shared/helpers/show-notification.helper';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */

type ResetPasswordFormProps = {
  onSuccess: () => void;
};
/* -------------------------------------------------------------------------- */
/*                                component                                   */
/* -------------------------------------------------------------------------- */

const ResetPasswordForm = ({ onSuccess }: ResetPasswordFormProps) => {
  const { i18n } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);

  const { resetPasswordToken } = useSearch({
    from: '/_public/_auth/reset-password/'
  });

  /* ********************************** FORM ********************************** */
  const form = useForm<ResetPasswordInput>({
    resolver: zodResolver(resetPasswordInputSchema),
    defaultValues: { resetPasswordToken: '', newPassword: '' },
    mode: 'onTouched'
  });

  /* ********************************** HOOKS ********************************* */

  const { isPending, mutate: resetPassword } = useResetPasswordMutation({
    mutationConfig: {
      onSuccess: () => {
        form.reset();
        showSuccessNotification(i18n.t('auth.resetPassword.resetSuccessDesc'));
        onSuccess();
      }
    }
  });

  /* ******************************** CALLBACKS ******************************* */

  const handleSubmit = useCallback(
    (values: ResetPasswordInput) => {
      resetPassword({
        body: {
          newPassword: values.newPassword,
          resetPasswordToken
        }
      });
    },
    [resetPassword, resetPasswordToken]
  );

  const toggleShowPw = useCallback(() => setShowPassword((v) => !v), []);

  /* ******************************** RENDERING ******************************* */

  return (
    <>
      <div className="text-center mb-6">
        <h1 className="text-xl font-extrabold text-foreground">
          {i18n.t('auth.resetPassword.resetPasswordTitle')}
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          {i18n.t('auth.resetPassword.resetPasswordSubtitle')}
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="w-full space-y-6"
        >
          <FormField
            control={form.control}
            name="newPassword"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel
                  className={fieldState.error ? 'text-red-500' : ''}
                  required
                >
                  {i18n.t('auth.resetPassword.newPassword')}
                </FormLabel>
                <FormControl>
                  <div className="relative">
                    <Input
                      {...field}
                      type={showPassword ? 'text' : 'password'}
                      placeholder={i18n.t('auth.resetPassword.placeholder')}
                      className=" h-10 border border-amber-400/30 bg-amber-400/10"
                      style={{
                        backgroundColor: 'hsl(228 23% 12%)'
                      }}
                      aria-invalid={!!fieldState.error}
                      disabled={isPending}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon"
                      className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                      onClick={toggleShowPw}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </Button>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full btn-gradient-primary"
            disabled={isPending}
          >
            {isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {isPending
              ? i18n.t('auth.resetPassword.resetting')
              : i18n.t('auth.resetPassword.resetButton')}
          </Button>
        </form>
      </Form>
    </>
  );
};

export default ResetPasswordForm;
