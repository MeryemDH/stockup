/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Badge } from '../../badge';

/* -------------------------------------------------------------------------- */
/*                               Component                                   */
/* -------------------------------------------------------------------------- */
export function CellCustomerVerifiedBadge({
  isVerified
}: {
  isVerified: boolean;
}) {
  const { i18n } = useTranslation();
/* ****************************RENDERING************************************* */
  return (
    <Badge
      className={`rounded-full text-[11px] font-bold px-2.5 border inline-flex items-center gap-1 
        ${isVerified ? 'bg-blue-500/10 text-blue-500 border-blue-500' : 'bg-(--destructive)/10 text-(--destructive) border-(--destructive)'}`}
    >
      {isVerified ? (
        <ShieldCheck className="h-3 w-3" />
      ) : (
        <ShieldAlert className="h-3 w-3" />
      )}
      {isVerified
        ? i18n.t('customers.verified')
        : i18n.t('customers.unverified')}
    </Badge>
  );
}
