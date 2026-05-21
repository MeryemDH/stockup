/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { Badge } from '@shared/components/ui/badge';
import { UserRole } from '@shared/types/enum';
import { useStore } from '@shared/store';
/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */


type CellRoleBadgeProps = {
  user?: string | null;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export const CellRoleBadge = ({ user }: CellRoleBadgeProps) => {
  const theme = useStore((s) => s.theme);

  if (!user) return null;
  
/********************************* RENDERING ******************************* */
  return (
    <Badge
      className={`rounded-full text-[11px] font-bold px-3 border ${
        user === UserRole.ADMIN
          ? theme === 'light'
            ? 'bg-(--navy-700)/15 text-(--navy-700) border-(--navy-700)/25'
            : 'bg-(--navy-800)/40 text-[#7A98D8] border-(--navy-700)'
          : 'bg-(--badge-active-bg) text-(--primary) border-(--primary)/25'
      }`}
    >
      {user}
    </Badge>
  );
};



