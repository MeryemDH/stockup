import AppProvider from '@shared/provider';
import { User } from '@shared/types/user';
import { QueryClient } from '@tanstack/react-query';
import { createRootRouteWithContext, Outlet } from '@tanstack/react-router';

type AppRootContext = {
  queryClient: QueryClient;
  isAuthenticated: boolean;
  session: User | null;
};

export const Route = createRootRouteWithContext<AppRootContext>()({
  component: () => (
    <AppProvider>
      <Outlet />
    </AppProvider>
  )
});
