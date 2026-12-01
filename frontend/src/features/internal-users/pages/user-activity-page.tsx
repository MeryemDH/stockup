import { useTranslation } from 'react-i18next';
import { ArrowLeft, Activity } from 'lucide-react';
import { useNavigate, useParams } from '@tanstack/react-router';
import { Button } from '@shared/components/ui/button';
import { RecentActivityCard } from '@shared/components/ui/recent-activity-card';

export default function UserActivityPage() {
  const { i18n } = useTranslation();
  const { userId } = useParams({ from: '/_private/internal-users/$userId/activity/' });
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4 h-full">
      <div className="flex items-center gap-3 shrink-0">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate({ to: '/internal-users/$userId', params: { userId } })}
        >
          <ArrowLeft className="h-4 w-4" />
        </Button>
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-(--muted-foreground)" />
          <h1 className="text-xl font-heading font-bold">
            {i18n.t('users.profile.recentActivity')}
          </h1>
        </div>
      </div>

      <div className="glass-card p-6 flex-1 min-h-0 flex flex-col overflow-hidden">
        <RecentActivityCard userId={userId} limit={15} infiniteScroll className="flex-1 min-h-0 overflow-y-auto scrollbar-discrete" />
      </div>
    </div>
  );
}
