/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import  SignInForm  from '@features/auth/components/sign-in';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';
import stockUpLogo from '@assets/images/logoprincipal2.png';

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */

function SignIn() {
  const { i18n } = useTranslation();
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
          <div className="flex items-center justify-center h-14 w-14 mb-8 rounded-xl border border-amber-400/30 bg-amber-400/10">
            <img
              src={stockUpLogo}
              alt="Stock Up"
              className="h-10 w-10 object-contain"
            />
          </div>

          <div className="text-center mb-10">
            <h1 className="text-xl font-bold text-foreground">
              {i18n.t('auth.signIn.form.welcome')}
            </h1>
            <p className="text-sm text-gray-500 mt-1">
              {i18n.t('auth.signIn.form.welcomeSub')}
            </p>
          </div>

          <div className="w-full">
            <SignInForm />
          </div>
        </div>
      </motion.div>
    </div>
  );
}

export default SignIn;
