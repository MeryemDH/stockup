/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import { useTranslation } from 'react-i18next';
//import { OrderStatus } from '@/shared/enums/OrderStatus.enum';
import { Badge } from './badge';
import { UserAccountStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type StatusType = UserAccountStatus.ACTIVE | UserAccountStatus.INACTIVE; // Extend this union type if you have more status types in the future

const labelKeys: Record<string, string> = {
  ACTIVE: 'common.active',
  INACTIVE: 'common.inactive'
};

type StatusBadgeProps = {
  status: StatusType;
  className?: string;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */

export function StatusBadge({ status }: StatusBadgeProps) {
  const { i18n } = useTranslation();
  const labelKey = labelKeys[status];

  return (
    <Badge
        variant="outline"
        className={
          status == UserAccountStatus.ACTIVE
            ? 'bg-(--success)/15 text-(--success) border-(--success)/30'
            : 'bg-(--destructive)/15 text-(--destructive) border-(--destructive)/30'
        }
      >
        <span
          className={`mr-1.5 h-1.5 w-1.5 rounded-full inline-block ${status == UserAccountStatus.ACTIVE ? 'bg-(--success)' : 'bg-(--destructive)'}`}
        />
      {i18n.t(labelKey)}
    </Badge>
  );
}
