/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Menu, ChevronRight } from 'lucide-react';
import { Button } from '@shared/components/ui/button';
import { Avatar, AvatarFallback } from '@shared/components/ui/avatar';
import { Separator } from '@shared/components/ui/separator';
import { useSession } from '@shared/hooks/use-session';
import { useStore } from '@shared/store';
import { LanguageDropdown } from '@shared/components/ui/language-dropdown';
import { ThemeToggle } from '@shared/components/ui/theme-toggle';
import { router } from '@shared/provider/RouterProvider';
import { NotificationBell } from '@features/notification/components/notfications-bell';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function TopBar() {
  const { i18n } = useTranslation();
  const toggleSidebar = useStore((s) => s.toggleSidebar);
  const { user } = useSession();

  /* ******************************** CALLBACKS ******************************* */
  const handleNavigateProfile = () => {
    router.navigate({ to: '/profile' });
  };
  /* ******************************** RENDERING ******************************* */
  return (
    <header className="h-16 flex items-center gap-4 px-4 lg:px-6 z-20 border-b border-border">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        className="lg:hidden text-gray-500 dark:text-gray-400"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="relative flex-1 max-w-md">
        <h1 className="font-semibold text-(--foreground) text-2xl">
          {' '}
          {i18n.t('auth.signIn.form.welcome')} {user?.username} 👋
        </h1>
      </div>

      <div className="flex items-center gap-1 ml-auto">
        <ThemeToggle />
        <LanguageDropdown />
        <NotificationBell/>
        <Separator orientation="vertical" className="h-6 mx-1 border" />

        {user && (
          <Button
            onClick={handleNavigateProfile}
            className="flex items-center gap-2 px-2 py-5 rounded-xl hover:bg-(--muted-foreground)/20 transition-colors"
          >
            <Avatar className="h-8 w-8">
              <AvatarFallback className="gradient-primary text-xs font-bold text-[#0a0d1a]">
                {user.username.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold leading-none text-foreground">
                {user.username}
              </p>
              <p className="text-[11px] text-gray-400">{user.role}</p>
            </div>
            <ChevronRight color="gray" />
          </Button>
        )}
      </div>
    </header>
  );
}
