/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { Avatar, AvatarFallback } from '../../avatar';

/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */

type CellUsernameProps = {
  username: string;
};

/* -------------------------------------------------------------------------- */
/*                                Component                                  */
/* -------------------------------------------------------------------------- */
export const CellUsername = ({ username }: CellUsernameProps) => {
  const initial = `${username?.[0] ?? ''}`.toUpperCase();

  /********************************* RENDERING ******************************* */
  return (
    <div className="flex items-center gap-3 min-w-0">
      <Avatar className="h-8 w-8">
        <AvatarFallback className="gradient-primary text-(--primary-foreground) font-black">
          {initial}
        </AvatarFallback>
      </Avatar>

      <span className="min-w-0 truncate font-semibold text-(--foreground)">
        {username}
      </span>
    </div>
  );
};
