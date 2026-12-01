import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';

import '@styles/global.css';
import RouterProvider from '@shared/provider/RouterProvider';

declare module '@tanstack/react-router' {}

const rootElement = document.getElementById('root')!;
if (!rootElement.innerHTML) {
  const root = ReactDOM.createRoot(rootElement);
  root.render(
    <StrictMode>
      <RouterProvider />
    </StrictMode>
  );
}
