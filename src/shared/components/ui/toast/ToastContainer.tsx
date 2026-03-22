import { createPortal } from 'react-dom';
import { useStore } from '@shared/store';
import ToastCard from './ToastCard';

export function ToastContainer() {
  const toasts = useStore((s) => s.toasts);

  return createPortal(
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col-reverse gap-3 pointer-events-none max-sm:bottom-4 max-sm:left-4 max-sm:right-4">
      {toasts.map((t) => (
        <ToastCard key={t.id} toast={t} />
      ))}
    </div>,
    document.body
  );
}