/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useCallback } from 'react';
import { useTranslation } from 'react-i18next';
import { MailCheck, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@shared/components/ui/button';
import { useForgotPasswordMutation } from '../api/forgot-password';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */
type CheckEmailInboxProps = {
  sentEmail: string;
  countdown: number;
  onResendSuccess: () => void;
};

/* -------------------------------------------------------------------------- */
/*                                components                                  */
/* -------------------------------------------------------------------------- */
const CheckEmailInbox = ({
  sentEmail,
  countdown,
  onResendSuccess
}: CheckEmailInboxProps) => {
  const { t } = useTranslation();

/* ********************************** HOOKS ********************************* */
  const { isPending, mutate: resend } = useForgotPasswordMutation({
    mutationConfig: {
      onSuccess: () => {
        onResendSuccess();
      }
    }
  });

const isDisabled = countdown > 0 || isPending;

/* ******************************** CALLBACKS ******************************* */
  const handleResend = useCallback(() => {
    if (countdown > 0 || isPending) return;
    resend({ body: { email: sentEmail } });
  }, [countdown, isPending, resend, sentEmail]);

/* ******************************** RENDERING ******************************* */
  return (
    <div className="text-center space-y-4 w-full">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ type: 'spring', stiffness: 200, damping: 18 }}
        className="mx-auto h-14 w-14 rounded-full flex items-center justify-center bg-green-100"
      >
        <MailCheck
          className="h-7 w-7"
          style={{ color: 'green' }}
        />
      </motion.div>

      <h2 className="text-xl font-extrabold text-foreground">
        {t('auth.emailSent')}
      </h2>

      <p className="text-sm text-gray-400">
        {t('auth.emailSentDesc')}{' '}
        <span className="font-bold text-foreground">{sentEmail}</span>
      </p>

      <p className="text-[13px] text-gray-400">{t('auth.checkSpam')}</p>

      <Button
        className="w-full rounded-full font-semibold text-white"
        disabled={isDisabled}
        onClick={handleResend}
        aria-live="polite"
        style={{ 
          background: 'hsl(142 71% 45%)',
          color: 'white'
        }}
      >
        {isPending ? (
          <Loader2 className="h-4 w-4 animate-spin" />
        ) : countdown > 0 ? (
          t('auth.resendIn', { count: countdown })
        ) : (
          t('auth.resendEmail')
        )}
      </Button>
    </div>
  );
};
export default CheckEmailInbox;
