/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ActivityIcon } from 'lucide-react';
import { useTranslation } from 'react-i18next';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function RecentActivityCard() {
    const { i18n } = useTranslation();
/** ******************************** RENDERING ******************************* */
  return (
    <div className="flex flex-col items-center justify-center py-8 gap-3 text-center">
      <div className="h-10 w-10 rounded-full bg-(--muted) flex items-center justify-center">
        <ActivityIcon className="h-5 w-5 text-(--muted-foreground)" />
      </div>
      <div>
        <p className="text-sm font-medium text-(--foreground)">
          {i18n.t('profile.activity.empty.title')}
        </p>
        <p className="text-xs text-(--muted-foreground) mt-0.5">
          {i18n.t('profile.activity.empty.sub')}
        </p>
      </div>
    </div>
  );
}
