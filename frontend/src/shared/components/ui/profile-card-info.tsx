/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { ShieldCheck } from 'lucide-react';
import { Avatar, AvatarFallback } from './avatar';
import { User } from '@shared/types/user';

/* -------------------------------------------------------------------------- */
/*                                   Component                                */
/* -------------------------------------------------------------------------- */
export function ProfileCardInfo( { user }: { user: User | null }) {
/** ******************************** RENDERING ******************************* */
  return (
    <>
      <div className="relative mb-4">
        <Avatar className="h-20 w-20">
          <AvatarFallback className="gradient-primary text-3xl font-bold text-(--primary-foreground)">
            {user?.username?.[0].toUpperCase()}
          </AvatarFallback>
        </Avatar>
        {user?.isVerified && (
          <span className="absolute bottom-0 right-0 h-5 w-5 rounded-full bg-blue-500 border-2 border-(--background) flex items-center justify-center">
            <ShieldCheck className="h-3 w-3 text-white" />
          </span>
        )}
      </div>

      <h2 className="text-lg font-bold text-(--foreground)">
        {user?.username}
      </h2>

      <p className="text-sm text-(--muted-foreground) mt-1">{user?.email}</p>

    </>
  );
}
