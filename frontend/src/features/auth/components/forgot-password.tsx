/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useCallback } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Loader2 } from 'lucide-react';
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
  ForgotPasswordInput,
  forgotPasswordInputSchema,
  useForgotPasswordMutation
} from '../api/forgot-password';
import { ApiResponseForgotPassword } from '../types';

/* -------------------------------------------------------------------------- */
/*                                Types                                      */
/* -------------------------------------------------------------------------- */

type ForgotPasswordFormProps = {
  onSuccess: (email: string) => void;
};

/* -------------------------------------------------------------------------- */
/*                                components                                  */
/* -------------------------------------------------------------------------- */
const ForgotPasswordForm = ({ onSuccess }: ForgotPasswordFormProps) => {
  const { i18n } = useTranslation();

  /* ********************************** FORM ********************************** */

  const form = useForm<ForgotPasswordInput>({
    resolver: zodResolver(forgotPasswordInputSchema),
    defaultValues: { email: '' },
    mode: 'onTouched'
  });

  /* ********************************** HOOKS ********************************* */

  const { isPending, mutate: forgotPasswordMutation } =
    useForgotPasswordMutation({
      mutationConfig: {
        onSuccess: (data: ApiResponseForgotPassword) => {
          onSuccess(data.data.email);
          form.reset();
        }
      }
    });
  /* ******************************** CALLBACKS ******************************* */

  const handleSubmit = useCallback(
    (values: ForgotPasswordInput) => {
      forgotPasswordMutation({ body: { email: values.email } });
    },
    [forgotPasswordMutation]
  );
  /* ******************************** RENDERING ******************************* */
  return (
    <>
      <div className="text-center mb-6">
        <h1 className="text-xl font-extrabold text-foreground">
          {i18n.t('auth.forgotPassword.forgotPasswordTitle')}
        </h1>
        <p className="text-sm text-gray-400 mt-1 max-w-[320px] mx-auto">
          {i18n.t('auth.forgotPassword.forgotPasswordSubtitle')}
        </p>
      </div>

      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="auth-form space-y-6"
        >
          <FormField
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <FormItem>
                <FormLabel
                  className={fieldState.error ? 'text-red-500' : ''}
                  required
                >
                  {i18n.t('auth.signIn.form.email')}
                </FormLabel>
                <FormControl>
                  <Input
                    {...field}
                    type="email"
                    autoComplete="email"
                    placeholder={i18n.t('auth.signIn.form.emailPlaceholder')}
                    style={{ backgroundColor: 'hsl(228 23% 12%)' }}
                    className=" h-10 border border-amber-400/30 bg-amber-400/10"
                    aria-invalid={!!fieldState.error}
                    disabled={isPending}
                  />
                </FormControl>
                <FormMessage  />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="btn-gradient-primary"
            disabled={isPending}
          >
            {isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
            {isPending
              ? i18n.t('auth.forgotPassword.sending')
              : i18n.t('auth.forgotPassword.sendLink')}
          </Button>
        </form>
      </Form>
    </>
  );
};

export default ForgotPasswordForm;
