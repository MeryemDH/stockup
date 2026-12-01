/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useCallback, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import stockUpLogo from '@assets/images/logoprincipal2.png';
import { router } from '@shared/provider/RouterProvider';
import CheckEmailInbox from '../components/check-email-inbox';
import { useCountdown } from '@shared/hooks/use-countdown';
import ForgotPasswordForm from '../components/forgot-password';
import { COUNT_DOWN_DURATION } from '@shared/constants/count-down-duration';
import { Button } from '@shared/components/ui';

/* -------------------------------------------------------------------------- */
/*                                Types                                      */
/* ------------------------------------------------------------------------- */

type ForgotPasswordStep = 'form' | 'sent';

/* -------------------------------------------------------------------------- */
/*                                component                                   */
/* -------------------------------------------------------------------------- */

function ForgotPasswordPage() {
  const { i18n } = useTranslation();
  const [step, setStep] = useState<ForgotPasswordStep>('form');
  const [sentEmail, setSentEmail] = useState('');

  /*********************************** HOOKS ********************************* */

  const { remaining, start: startCountdown } = useCountdown({
    duration: COUNT_DOWN_DURATION
  });

  /* ******************************** CALLBACKS ******************************* */
  const handleFormSuccess = useCallback(
    (email: string) => {
      setSentEmail(email);
      setStep('sent');
      startCountdown();
    },
    [startCountdown]
  );

  const handleResendSuccess = useCallback(
    () => startCountdown(),
    [startCountdown]
  );

  /* ******************************** RENDERING ******************************* */

  return (
    <div className="min-h-screen flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md"
      >
        <div className="glass-card p-8 flex flex-col items-center">
          {step === 'form' && (
            <div className="flex items-center justify-center h-14 w-14 mb-8 rounded-xl border border-amber-400/30 bg-amber-400/10">
              <img
                src={stockUpLogo}
                alt="StockUp"
                className="h-10 w-10 object-contain"
              />
            </div>
          )}

          <div className="w-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.25, ease: 'easeInOut' }}
              >
                {step === 'form' ? (
                  <ForgotPasswordForm onSuccess={handleFormSuccess} />
                ) : (
                  <CheckEmailInbox
                    sentEmail={sentEmail}
                    countdown={remaining}
                    onResendSuccess={handleResendSuccess}
                  />
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          <Button
            onClick={() => router.navigate({ to: '/sign-in' })}
            className="w-full text-center text-[13px] text-gray-400 hover:text-amber-400 cursor-pointer transition-colors mt-6"
          >
            {i18n.t('auth.backToLogin')}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export default ForgotPasswordPage;
