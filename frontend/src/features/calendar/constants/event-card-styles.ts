/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */
import type { EventStatus } from '@shared/types/calandar';
import { DiscountStatus } from '@shared/types/enum';

/* ── Event status badge styles ──────────────────────────────────────────────── */
export const EVENT_STATUS_BADGE: Record<EventStatus, { bg: string; color: string; border: string }> = {
  COMPLETED:   { bg: 'var(--muted)',                 color: 'var(--muted-foreground)', border: 'var(--border)' },
  IN_PROGRESS: { bg: 'hsla(38 92% 50% / 0.15)',      color: 'var(--warning)',          border: 'hsla(38 92% 50% / 0.30)' },
  CANCELLED:   { bg: 'hsla(0 84% 60% / 0.12)',       color: 'var(--destructive)',      border: 'hsla(0 84% 60% / 0.25)' },
  PLANNED:     { bg: 'hsla(217 91% 60% / 0.15)',     color: 'hsl(217 91% 60%)',        border: 'hsla(217 91% 60% / 0.30)' },
};

/* ── Discount status badge styles ──────────────────────────────────────────────── */
export const DISCOUNT_STATUS_BADGE: Record<DiscountStatus, { bg: string; color: string; border: string }> = {
  [DiscountStatus.ACTIVE]:    { bg: 'rgba(34,197,94,0.15)',   color: '#16A34A', border: 'rgba(34,197,94,0.35)' },
  [DiscountStatus.EXPIRED]:   { bg: 'rgba(239,68,68,0.15)',   color: '#DC2626', border: 'rgba(239,68,68,0.35)' },
  [DiscountStatus.SCHEDULED]: { bg: 'rgba(59,130,246,0.15)',  color: '#3B82F6', border: 'rgba(59,130,246,0.35)' },
};

/* ── Event type colors (for left border) ──────────────────────────────────────────────── */
export const LINK_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font)', fontSize: 12, color: 'var(--primary)',
  textDecoration: 'none', fontWeight: 600,
};

/* ── Event type colors (for left border) ──────────────────────────────────────────────── */
export const VAL_STYLE: React.CSSProperties = {
  fontFamily: 'var(--font)', fontSize: 12, color: 'var(--foreground)',
};
