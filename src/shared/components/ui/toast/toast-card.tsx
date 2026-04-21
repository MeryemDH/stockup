import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useStore } from '@shared/store';
import type { ToastItem, ToastType } from '@shared/store/toast-slice';
import { Button } from '@shared/components/ui/button';

const ICON_MAP: Record<
  ToastType,
  {
    icon: React.ElementType;
    color: string;
    bg: string;
    border: string;
    progress: string;
  }
> = {
  success: {
    icon: CheckCircle2,
    color: 'var(--success)',
    bg: 'var(--success-subtle)',
    border: 'var(--success)',
    progress: 'var(--success)'
  },
  error: {
    icon: XCircle,
    color: 'var(--destructive)',
    bg: 'var(--destructive-subtle)',
    border: 'var(--destructive)',
    progress: 'var(--destructive)'
  },
  warning: {
    icon: AlertTriangle,
    color: 'var(--warning)',
    bg: 'var(--warning-subtle)',
    border: 'var(--warning)',
    progress: 'var(--warning)'
  },
  info: {
    icon: Info,
    color: 'var(--info)',
    bg: 'var(--info-subtle)',
    border: 'var(--info)',
    progress: 'var(--info)'
  }
};

function ToastCard({ toast }: { toast: ToastItem }) {
  const { i18n } = useTranslation();
  const removeToast = useStore((s) => s.removeToast);
  const [exiting, setExiting] = useState(false);
  const [paused, setPaused] = useState(false);

  const cfg = ICON_MAP[toast.type];
  const Icon = cfg.icon;

  const handleClose = () => {
    setExiting(true);
    setTimeout(() => removeToast(toast.id), 260);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setExiting(true);
      setTimeout(() => removeToast(toast.id), 260);
    }, toast.duration);

    return () => clearTimeout(timer);
  }, [toast.id, toast.duration, removeToast]);

  return (
    <div
      className={`relative min-w-320px max-w-400px rounded-[14px] p-3.5 pr-10 pointer-events-auto transition-all duration-260 ${
        exiting
          ? 'opacity-0 translate-y-2 scale-95'
          : 'opacity-100 translate-y-0 scale-100'
      }`}
      style={{
        background: 'var(--card)',
        color: 'var(--card-foreground)',
        border: '1px solid var(--border)',
        borderLeft: `3px solid ${cfg.border}`,
        boxShadow: 'var(--toast-shadow)'
      }}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="flex items-start gap-3">
        <div
          className="h-8 w-8 rounded-full flex items-center justify-center shrink-0"
          style={{ background: cfg.bg }}
        >
          <Icon className="h-4 w-4" style={{ color: cfg.color }} />
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-[13px] font-bold text-(--card-foreground)">{toast.title}</p>
          {toast.message && (
            <p className="text-xs mt-0.5 text-(--muted-foreground)">
              {toast.message}
            </p>
          )}
          {toast.action && (
            <Button
              onClick={toast.action.onClick}
              variant="link"
              size="xs"
              className="mt-1.5 h-auto p-0 text-[11px] font-semibold text-(--primary)"
            >
              {toast.action.label}
            </Button>
          )}
        </div>
      </div>

      <Button
        onClick={handleClose}
        variant="ghost"
        size="icon-xs"
        aria-label={i18n.t('common.close')}
        className="absolute top-2.5 right-2.5 text-(--muted-foreground) hover:bg-(--accent) hover:text-(--foreground)"
      >
        <X className="h-3.5 w-3.5" />
      </Button>

      <div className="absolute bottom-0 left-0 right-0 h-0.5 rounded-b-[14px] overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            background: cfg.progress,
            animation: `toast-progress ${toast.duration}ms linear forwards`,
            animationPlayState: paused ? 'paused' : 'running'
          }}
        />
      </div>
    </div>
  );
}

export default ToastCard;
