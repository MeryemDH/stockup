/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { Button } from '@shared/components/ui/button';
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { ShieldX } from 'lucide-react';
import { router } from '@shared/provider/RouterProvider';

/* -------------------------------------------------------------------------- */
/*                                Component                                   */
/* -------------------------------------------------------------------------- */

function Unauthorized() {
  const { i18n } = useTranslation();
  
  /* ******************************** CALLBACKS ******************************* */
  const handleDashboard = () => {
    router.navigate({ to: '/dashboard' });
  };
  const handleSignOut = () => {
    router.navigate({ to: '/' });
  };
/* ******************************** RENDERING ******************************* */
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center text-center gap-6"
      >
        {/* Icon */}
        <motion.div
          animate={{ rotate: [0, -5, 5, -5, 0] }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-20 w-20 rounded-full flex items-center justify-center"
          style={{ background: 'hsla(0 84% 60% / 0.1)' }}
        >
          <ShieldX className="h-10 w-10 text-destructive" />
        </motion.div>
        {/* Text */}
        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-extrabold text-foreground">
            {i18n.t('errors.nest.unauthorized')}
          </h1>
          <p className="max-w-sm text-muted-foreground">
            {i18n.t('errors.auth.accessDenied')}
          </p>
        </div>
        {/* Buttons */}
        <div className="flex items-center gap-3">
          <Button
            className="btn-gradient-primary rounded-full font-bold h-10 w-50"
            style={{ color: '#0a0d1a' }}
            onClick={handleDashboard}
          >
            {i18n.t('errors.backHome')}
          </Button>
          <Button
            variant="ghost"
            className="h-10 w-30 text-destructive border-destructive"
            style={{
              background: 'hsla(0 0% 100% / 0.06)'
            }}
            onClick={handleSignOut}
          >
            {i18n.t('errors.auth.signOut')}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
export default Unauthorized;
