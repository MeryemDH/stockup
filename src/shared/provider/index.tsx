/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
// Tanstack React Query
import { QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

// Error boundary
import { ErrorBoundary } from 'react-error-boundary';

// Lib
import { queryClient } from '@lib/react-query';
import { MainErrorFallback } from '@shared/components/errors';

// Toast
import { ToastContainer } from '@shared/components/ui/toast/toast-container';

// Tooltip
import { TooltipProvider } from '@shared/components/ui/tooltip';

// Types
import { AppProviderProps } from './types';

/* -------------------------------------------------------------------------- */
/*                                  Component                                 */
/* -------------------------------------------------------------------------- */
function AppProvider({ children }: AppProviderProps) {

  /* ******************************** RENDERING ******************************* */
  return (
    <ErrorBoundary FallbackComponent={MainErrorFallback}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          {import.meta.env.DEV && <ReactQueryDevtools position="bottom" />}
          <ToastContainer />
          {children}
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default AppProvider;
