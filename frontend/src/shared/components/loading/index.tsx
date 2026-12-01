/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
function Loading() {
  const { i18n } = useTranslation();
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
        <motion.div
          animate={{ rotate: [0, 360] }}
          transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
          className="h-20 w-20 rounded-2xl flex items-center justify-center"
          style={{ background: 'hsla(217 91% 60% / 0.1)' }}
        >
          <Loader2 className="h-9 w-9" style={{ color: 'hsl(217 91% 60%)' }} />
        </motion.div>

        <div className="flex flex-col gap-2">
          <h1
            className="text-2xl font-extrabold text-foreground"
          >
            {i18n.t('errors.loading')}
          </h1>
          <p className="max-w-sm text-muted-foreground">
            {i18n.t('errors.loadingDescription')}
          </p>
        </div>
      </motion.div>
    </div>
  );
}

export default Loading;
