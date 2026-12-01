/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useEffect, useState } from 'react';
import { useStore } from '@shared/store';
import { User } from '@shared/types/user';

/* -------------------------------------------------------------------------- */
/*                                 custom hook                                */
/* -------------------------------------------------------------------------- */

export function useSession() {
  const [user, setUser] = useState<Omit<User, 'id'> | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    useStore.getState()
      .getSession()
      .then(setUser)
      .finally(() => setIsLoading(false));
  }, []);

  return { user, isLoading };
}