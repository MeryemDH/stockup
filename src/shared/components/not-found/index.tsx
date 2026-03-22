/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { FileQuestion } from 'lucide-react';
import { Button } from '@shared/components/ui';
import { router } from '@shared/provider/RouterProvider';

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
function NotFound() {
  const { i18n } = useTranslation();
  /* ******************************** CALLBACKS ******************************* */
    const handleDashboard = () => {
      router.navigate({ to: '/dashboard' });
    };
   
/* ******************************** RENDERING ******************************* */
  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-background">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center text-center gap-6"
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className="h-20 w-20 rounded-2xl flex items-center justify-center"
          style={{ background: 'hsla(217 91% 60% / 0.1)' }}
        >
          <FileQuestion
            className="h-9 w-9"
            style={{ color: 'hsl(217 91% 60%)' }}
          />
        </motion.div>

        <div className="flex flex-col gap-2">
          <h1 className="text-2xl font-extrabold text-foreground">
            {i18n.t('errors.nest.notFound')}
          </h1>
          <p className="max-w-sm text-muted-foreground">
            {i18n.t('errors.nest.pageNotFound')}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Button
            className="gradient-primary shadow-amber rounded-full font-bold h-10 w-50"
            style={{ color: '#0a0d1a' }}
            onClick={handleDashboard}
          >
            {i18n.t('errors.backHome')}
          </Button>
        </div>
      </motion.div>
    </div>
  );
}

export default NotFound;
