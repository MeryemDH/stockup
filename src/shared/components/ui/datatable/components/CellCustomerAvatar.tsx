/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { CustomerNode } from '@features/customers/types';
import { Avatar, AvatarImage, AvatarFallback } from '../../avatar';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */

type CellCustomerAvatarProps = {
  customer: CustomerNode;
};

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */
export const CellCustomerAvatar = ({ customer }: CellCustomerAvatarProps) => {
  const initials = (customer.username ?? '??').slice(0, 2).toUpperCase();
  return (
    <div className="flex items-center gap-3">
      <Avatar className="h-8 w-8">
        <AvatarImage src={customer.profile?.userImageUrl} alt={customer.username} />
        <AvatarFallback className="gradient-primary text-xs font-bold text-(--primary-foreground)">
          {initials}
        </AvatarFallback>
      </Avatar>
      <div className="flex flex-col">
        <span className="font-semibold text-[13px]">@{customer.username}</span>
        {customer.profile?.shopName && (
          <span className="text-[11px] text-(--muted-foreground)">
            {customer.profile.shopName}
          </span>
        )}
      </div>
    </div>
  );
};
