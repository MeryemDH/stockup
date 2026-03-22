/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslation } from 'react-i18next';
import { Eye, EyeOff, Loader2 } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { Input } from '@shared/components/ui/input';
import { router } from '@shared/provider/RouterProvider';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage
} from '@shared/components/ui/form';
import { useState } from 'react';
import { SignInInput, signInInputSchema } from '../api/sign-in';
import { useStore } from '@shared/store';
import { useSignInMutation } from '../api/sign-in';
import { ApiResponseSignIn } from '../types';

/* -------------------------------------------------------------------------- */
/*                                components                                  */
/* -------------------------------------------------------------------------- */

const SignInForm = () => {
  const { i18n } = useTranslation();
  const [showPassword, setShowPassword] = useState(false);

  /* ********************************** FORM ********************************** */
  const form = useForm<SignInInput>({
    resolver: zodResolver(signInInputSchema),
    defaultValues: { email: '', password: '' },
    mode: 'onTouched'
  });

  /* ********************************** STORE ********************************* */
  const { signIn: setAuthSession } = useStore();

  /* ********************************** HOOKS ********************************* */
  /**
   * Handles the sign-in process.
   * This function triggers the sign-in mutation when the user clicks the "Sign in" button.
   * It uses the `signIn` function from the `useSignInMutation` hook to send the request.
   */
  const { mutate: signInMutate, isPending } = useSignInMutation({
    mutationConfig: {
      onSuccess: (data: ApiResponseSignIn) => {
        setAuthSession({
          data: data.data.user,
          accessToken: data.data.accessToken
        });
        return router.navigate({ to: '/dashboard' });
      }
    }
  });

  /* ******************************** CALLBACKS ******************************* */
  const handleSignIn = (values: SignInInput) => {
    signInMutate({
      body: { email: values.email, password: values.password }
    });
  };

  /* ******************************** RENDERING ******************************* */

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(handleSignIn)} className="space-y-6">
        {/*  Email  */}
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
                  placeholder={i18n.t('auth.signIn.form.emailPlaceholder')}
                  style={{ backgroundColor: 'hsl(228 23% 12%)' }}
                  className=" h-10 border border-amber-400/30 bg-amber-400/10"
                  aria-invalid={!!fieldState.error}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        {/*  Password  */}
        <FormField
          control={form.control}
          name="password"
          render={({ field, fieldState }) => (
            <FormItem>
              <FormLabel
                required
                className={fieldState.error ? 'text-red-500' : ''}
              >
                {i18n.t('auth.signIn.form.password')}
              </FormLabel>
              <FormControl>
                <div className="relative">
                  <Input
                    {...field}
                    type={showPassword ? 'text' : 'password'}
                    placeholder={i18n.t('auth.signIn.form.passwordPlaceholder')}
                    style={{ backgroundColor: 'hsl(228 23% 12%)' }}
                    className=" h-10 border border-amber-400/30 bg-amber-400/10"
                    aria-invalid={!!fieldState.error}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-muted-foreground"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </FormControl>
              <FormMessage />
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => router.navigate({ to: '/forgot-password' })}
                  className="text-xs text-gray-500 hover:text-amber-400 transition cursor-pointer"
                >
                  {i18n.t('auth.signIn.form.forgotPassword')}
                </button>
              </div>
            </FormItem>
          )}
        />

        <Button
          type="submit"
          className="w-full h-10  btn-gradient-primary shadow-amber "
          disabled={isPending}
        >
          {isPending && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}
          {isPending
            ? i18n.t('auth.signIn.form.signing')
            : i18n.t('auth.signIn.form.signin')}
        </Button>
      </form>
    </Form>
  );
};

export default SignInForm;
