/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { useSession } from '@shared/hooks/use-session';
import { PageHeader } from '@shared/components/ui/page-header';

import { ProfileCard } from '../components/profile-cards';
import { InfoTab } from '../components/profile-tabs/info-tab';
import { SecurityTab } from '../components/profile-tabs/security-tab';
import { PreferencesTab } from '../components/profile-tabs/preference-tab';
import { RecentActivityCard } from '@shared/components/ui/recent-activity-card';
/* -------------------------------------------------------------------------- */
/*                                   Page                                     */
/* -------------------------------------------------------------------------- */

export default function AdminProfilePage() {
  const { i18n } = useTranslation();
  const { user } = useSession();

  /* ******************************** RENDERING ******************************* */
  if (!user) return null;

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <PageHeader title={i18n.t('profile.title')} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="flex flex-col gap-6 lg:h-full">
          <ProfileCard />

          <div className="glass-card p-6 flex flex-col lg:flex-1 lg:min-h-0">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-heading font-bold">
                {i18n.t('users.profile.recentActivity')}
              </h2>
              <Link
                to="/dashboard/activity"
                className="flex items-center gap-1 text-xs font-medium text-(--muted-foreground) hover:text-(--foreground) transition-colors"
              >
                {i18n.t('dashboard.viewDetails')} <ArrowRight className="h-3 w-3" />
              </Link>
            </div>
            <RecentActivityCard />
          </div>
        </div>

        <div className="lg:col-span-2 flex flex-col gap-6 lg:h-full">
          <div className="glass-card p-6">
            <h2 className="text-lg font-heading font-bold mb-4">
              {i18n.t('profile.personalInfo')}
            </h2>
            <InfoTab />
          </div>

          <div className="glass-card p-6">
            <h2 className="text-lg font-heading font-bold mb-4">
              {i18n.t('profile.security')}
            </h2>
            <SecurityTab />
          </div>

          <div className="glass-card p-6">
            <h2 className="text-lg font-heading font-bold mb-4">
              {i18n.t('profile.preferences')}
            </h2>
            <PreferencesTab />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
