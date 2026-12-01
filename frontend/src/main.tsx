import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

import '@styles/global.css';
import RouterProvider from '@shared/provider/RouterProvider';

import { env } from '@configs/env';

declare module '@tanstack/react-router' {}

console.log('Sentry is working /', env.environment);


const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <RouterProvider />
    </StrictMode>
  );
}
