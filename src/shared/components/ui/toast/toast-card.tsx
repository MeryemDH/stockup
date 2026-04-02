import React, { useEffect, useState } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, Info, X } from 'lucide-react';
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
    color: '#4ADE80',
    bg: 'rgba(34,197,94,0.12)',
    border: '#22C55E',
    progress: '#22C55E'
  },
  error: {
    icon: XCircle,
    color: '#F87171',
    bg: 'rgba(239,68,68,0.12)',
    border: '#EF4444',
    progress: '#EF4444'
  },
  warning: {
    icon: AlertTriangle,
    color: '#FBBF24',
    bg: 'rgba(245,158,11,0.12)',
    border: '#F59E0B',
    progress: '#F59E0B'
  },
  info: {
    icon: Info,
    color: '#60A5FA',
    bg: 'rgba(59,130,246,0.12)',
    border: '#3B82F6',
    progress: '#3B82F6'
  }
};

function ToastCard({ toast }: { toast: ToastItem }) {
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
        background: '#1A1D2E',
        border: '1px solid rgba(255,255,255,0.08)',
        borderLeft: `3px solid ${cfg.border}`,
        boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 4px 16px rgba(0,0,0,0.3)'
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
          <p className="text-[13px] font-bold text-[#F1F3F9]">{toast.title}</p>
          {toast.message && (
            <p className="text-xs mt-0.5 text-[rgba(255,255,255,0.50)]">
              {toast.message}
            </p>
          )}
          {toast.action && (
            <Button
              onClick={toast.action.onClick}
              className="text-[11px] font-semibold mt-1.5 hover:underline text-[#F08C00]"
            >
              {toast.action.label}
            </Button>
          )}
        </div>
      </div>

      <Button
        onClick={handleClose}
        className="absolute top-3.5 right-3 hover:opacity-100 transition-opacity text-[rgba(255,255,255,0.35)]"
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
