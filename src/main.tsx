import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

import '@styles/global.css';
import RouterProvider from '@shared/provider/RouterProvider';

import * as Sentry from '@sentry/react';
import { env } from '@configs/env';
import logStockUp from '@shared/helpers/sentry-logs-helper';

declare module '@tanstack/react-router' {}

console.log('Sentry is working /', env.environment);

Sentry.init({
  dsn: env.sentry.dsn,
  sendDefaultPii: true,
  environment: env.environment,
  enabled: !env.isLocal
});

switch (true) {
  case env.isLocal:
    logStockUp(
      'ENV',
      '💻 Environment: Local Development — StockUp is running on your machine, code away!'
    );
    break;

  case env.isDevelop:
    logStockUp('ENV', '🛠️ Environment: Development — Here, anything goes!');
    break;

  case env.isStaging:
    logStockUp('ENV', '🧪 Environment: Staging — Tests are under close watch.');
    break;

  case env.isProduction:
    logStockUp(
      'ENV',
      '🚦 Environment: Production — Careful, every action counts!'
    );
    break;

  default:
    logStockUp('WARN', 'Unknown environment detected');
    break;
}

logStockUp(
  'INFO',
  '✅ Sentry is operational and ready to catch logs! #sentry #healthcheck'
);

const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <RouterProvider />
    </StrictMode>
  );
}
