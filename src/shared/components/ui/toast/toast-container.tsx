import { createPortal } from 'react-dom';
import { useStore } from '@shared/store';
import ToastCard from './toast-card';

export function ToastContainer() {
  const toasts = useStore((s) => s.toasts);

  return createPortal(
    <div className="fixed top-6 right-6 z-9999 flex flex-col gap-3 pointer-events-none max-sm:top-4 max-sm:left-4 max-sm:right-4">
      {toasts.map((t) => (
        <ToastCard key={t.id} toast={t} />
      ))}
    </div>,
    document.body
  );
}