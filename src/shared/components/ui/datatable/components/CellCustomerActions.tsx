/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { Eye, Pencil, ShieldOff, ShieldCheck as ShieldOn } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Button } from '../..';
import { CustomerNode } from '@features/customers/types';
import { router } from '@shared/provider/RouterProvider';
import { UserAccountStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
type CellCustomerActionsProps = {
  customer: CustomerNode;
  onEdit?: (id: string) => void;
};

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
export function CellCustomerActions({
  customer,
  onEdit
}: CellCustomerActionsProps) {
  const { i18n } = useTranslation();
  /* ----------------------------- Handlers -------------------------------- */
  const handleOnclick = () => {
    router.navigate({ to: `/customers/${customer.id}` });
  };
  /* ****************************RENDERING************************************* */
  return (
    <div className="flex items-center gap-1">
      <Button
        title={i18n.t('customers.viewProfile')}
        onClick={(e) => {
          e.stopPropagation();
          handleOnclick();
        }}
        className="h-7 w-7 inline-flex items-center justify-center rounded-xl border border-border text-(--muted-foreground) transition-colors hover:text-(--primary) hover:border-(--primary)"
      >
        <Eye className="h-3.5 w-3.5" />
      </Button>
      <Button
        title={i18n.t('common.edit')}
        onClick={(e) => {
          e.stopPropagation();
          onEdit?.(customer.id);
        }}
        className="h-7 w-7 inline-flex items-center justify-center rounded-xl border border-border text-(--muted-foreground) transition-colors hover:text-(--primary) hover:border-(--primary)"
      >
        <Pencil className="h-3.5 w-3.5" />
      </Button>
      <Button
        title={
          customer.accountStatus == UserAccountStatus.ACTIVE
            ? i18n.t('customers.block')
            : i18n.t('customers.unblock')
        }
        onClick={(e) => {
          e.stopPropagation();
        }}
        className="h-7 w-7 inline-flex items-center justify-center rounded-xl border border-(--border) text-(--muted-foreground) transition-colors hover:text-(--primary) hover:border-(--primary)"
      disabled

      >
        {customer.accountStatus == UserAccountStatus.ACTIVE ? (
          <ShieldOff className="h-3.5 w-3.5" />
        ) : (
          <ShieldOn className="h-3.5 w-3.5" />
        )}
      </Button>
    </div>
  );
}
