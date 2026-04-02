/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useTranslation } from 'react-i18next';
import { Search, Menu, ChevronRight } from 'lucide-react';
import { Input } from '@shared/components/ui/input';
import { Button } from '@shared/components/ui/button';
import { Avatar, AvatarFallback } from '@shared/components/ui/avatar';
import { Separator } from '@shared/components/ui/separator';
import { useSession } from '@shared/hooks/use-session';
import { useStore } from '@shared/store';
import { LanguageDropdown } from '@shared/components/ui/language-dropdown';
import { ThemeToggle } from '@shared/components/ui/theme-toggle';

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function TopBar() {
  const { i18n } = useTranslation();
  const toggleSidebar = useStore((s) => s.toggleSidebar);
  const { user } = useSession();

  /* ******************************** CALLBACKS ******************************* */
  const handleNavigateProfile = () => {
    console.log('profile');
  };
  /* ******************************** RENDERING ******************************* */
  return (
    <header className="h-16 flex items-center gap-4 px-4 lg:px-6 sticky top-0 z-20 bg-background border-b border-border">
      <Button
        variant="ghost"
        size="icon"
        onClick={toggleSidebar}
        className="lg:hidden text-gray-500 dark:text-gray-400"
      >
        <Menu className="h-5 w-5" />
      </Button>

      <div className="relative flex-1 max-w-md">
        <Search
          className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-500"
        />
        <Input
          placeholder={i18n.t('common.search')}
          className="pl-9 h-9 text-sm"
        />
      </div>

      <div className="flex items-center gap-1 ml-auto">
        <ThemeToggle />
        <LanguageDropdown />
        <Separator orientation="vertical" className="h-6 mx-1 border" />

        {user && (
          <Button
            onClick={handleNavigateProfile}
            className="flex items-center gap-2 px-2 py-5 rounded-xl"
            variant="ghost"
          >
            <Avatar className="h-8 w-8">
              <AvatarFallback
                className="gradient-primary text-xs font-bold text-[#0a0d1a]"
              >
                {user.profile?.firstName?.[0]}
                {user.profile?.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
            <div className="hidden md:block text-left">
              <p className="text-sm font-semibold leading-none text-foreground">
                {user.profile?.firstName} {user.profile?.lastName}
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
