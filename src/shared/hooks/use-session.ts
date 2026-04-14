/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useEffect, useState } from 'react';
import { useStore } from '@shared/store';
import { User } from '@shared/types/user';

/* -------------------------------------------------------------------------- */
/*                                 custom hook                                */
/* -------------------------------------------------------------------------- */

/**
 * useSession
 *
 * This hook provides the current user session and its loading status.
 *
 * @returns {{ user: User | null, isLoading: boolean }} - An object containing the user session and its loading status.
 * @example
 * const { user, isLoading } = useSession();
 * if (isLoading) return <Loader2 />;
 * if (!user) return <div>You are not logged in.</div>;
 * return <div>Welcome, {user.name}!</div>;
 */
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