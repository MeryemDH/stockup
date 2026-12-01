/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { UserRole } from '@shared/types/enum';
import { Shield, Headphones } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from './button';

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function RoleSelector({
  value,
  onChange
}: {
  value: string;
  onChange: (v: UserRole.ADMIN | UserRole.SUPPORT) => void;
}) {
  const { i18n } = useTranslation();
  const ROLE_OPTIONS = [
    {
      value: 'ADMIN' as UserRole.ADMIN,
      icon: Shield,
      labelKey: 'users.roleOptions.admin',
      descKey: 'users.roleOptions.adminDescription'
    },
    {
      value: 'SUPPORT' as UserRole.SUPPORT,
      icon: Headphones,
      labelKey: 'users.roleOptions.support',
      descKey: 'users.roleOptions.supportDescription'
    }
  ] as const;
/** ******************************** RENDERING ******************************* */
  return (
    <div className="grid grid-cols-2 gap-3">
      {ROLE_OPTIONS.map(
        ({ value: roleValue, icon: Icon, labelKey, descKey }) => {
          const isActive = value === roleValue;
          const btnClasses = `flex flex-col h-full items-center gap-2 p-4 rounded-xl border text-center transition-all ${
            isActive
              ? 'border-(--primary)/50'
              : 'border-(--border) hover:border-(--border)/80'
          }`;
          const iconClasses = `h-6 w-6 ${isActive ? 'text-(--primary)' : 'text-(--muted-foreground)'}`;

          return (
            <Button
              key={roleValue}
              type="button"
              onClick={() => onChange(roleValue)}
              className={btnClasses}
              style={
                isActive
                  ? {
                      background: 'var(--badge-active-bg)',
                      boxShadow: '0 0 12px rgba(var(--primary-rgb), 0.15)'
                    }
                  : {}
              }
            >
              <Icon className={iconClasses} />
              <p className="text-sm font-medium text-(--foreground)">
                {i18n.t(labelKey)}
              </p>
              <p className="text-[11px] text-(--muted-foreground)">
                {i18n.t(descKey)}
              </p>
            </Button>
          );
        }
      )}
    </div>
  );
}
