/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { motion } from 'framer-motion';
import { router } from '@shared/provider/RouterProvider';
import stockUpLogo from '@assets/images/logoprincipal2.png';
import ResetPasswordForm from '../components/reset-password';

/* -------------------------------------------------------------------------- */
/*                                component                                   */
/* -------------------------------------------------------------------------- */
function ResetPasswordPage() {

/* ******************************** CALLBACKS ******************************* */
  const handleOnSuccess = () => {
    router.navigate({ to: '/sign-in' });
  };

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
              alt="StockUp"
              className="h-10 w-10 object-contain"
            />
          </div>

          <ResetPasswordForm onSuccess={handleOnSuccess} />
        </div>
      </motion.div>
    </div>
  );
}

export default ResetPasswordPage;
