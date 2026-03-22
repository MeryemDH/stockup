/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { AlertTriangle } from 'lucide-react';
import { Button } from '../ui';
import { router } from '@shared/provider/RouterProvider';

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
function MainErrorFallback() {
  const { i18n } = useTranslation();
/* ******************************** CALLBACKS ******************************* */
  const handleDashboard = () => {
    router.navigate({ to: '/dashboard' });
  };
  
/* ******************************** RENDERING ******************************* */
  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 bg-background"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center text-center gap-6"
      >
        {/* Icon */}
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="h-20 w-20 rounded-2xl flex items-center justify-center"
          style={{ background: 'hsla(38 92% 50% / 0.1)' }}
        >
          <AlertTriangle
            className="h-9 w-9"
            style={{ color: 'hsl(38 92% 50%)' }}
          />
        </motion.div>

        {/* Text */}
        <div className="flex flex-col gap-2">
          <h1
            className="text-2xl font-extrabold text-foreground"
          >
            {i18n.t('errors.genericError')}
          </h1>
          <p
            className="max-w-sm mx-auto text-muted-foreground"
          >
            {i18n.t('errors.somethingWentWrong')}
          </p>
        </div>

        {/* Buttons */}
        <div className="flex items-center gap-3">
          <Button
            className="btn-gradient-primary rounded-full font-bold h-10"
            style={{ color: '#0a0d1a' }}
            onClick={() => window.location.reload()}
          >
            {i18n.t('errors.refresh')}
          </Button>
          <Button
            variant="ghost"
            className="w-50 h-10 text-muted-foreground"
            style={{
              background: 'hsla(0 0% 100% / 0.06)',
            }}
            onClick={handleDashboard}
          >
            {i18n.t('errors.backHome')}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export { MainErrorFallback };