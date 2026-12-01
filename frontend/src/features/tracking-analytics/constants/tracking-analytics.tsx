/* -------------------------------------------------------------------------- */
/*                               Dependencies                                 */
/* -------------------------------------------------------------------------- */
import { Eye, ShoppingBag, CreditCard, CheckCircle2 } from 'lucide-react';
import { Smartphone, Apple, HelpCircle } from 'lucide-react';

/* -------------------------------------------------------------------------- */
/*                             Funnel Constants                               */
/* -------------------------------------------------------------------------- */

export const EVENT_NAME_TO_STEP: Record<
  string,
  'VIEWED' | 'ADDED_TO_CART' | 'CHECKOUT' | 'PURCHASED'
> = {
  view_item: 'VIEWED',
  add_to_cart: 'ADDED_TO_CART',
  begin_checkout: 'CHECKOUT',
  purchase: 'PURCHASED',
};

export const FUNNEL_EVENT_ORDER = [
  'view_item',
  'add_to_cart',
  'begin_checkout',
  'purchase',
] as const;

export const FUNNEL_STEP_ICONS: Record<string, React.ReactNode> = {
  VIEWED: <Eye size={14} />,
  ADDED_TO_CART: <ShoppingBag size={14} />,
  CHECKOUT: <CreditCard size={14} />,
  PURCHASED: <CheckCircle2 size={14} />,
};

/* -------------------------------------------------------------------------- */
/*                             Device Constants                               */
/* -------------------------------------------------------------------------- */

export const PLATFORM_CONFIG: Record<
  string,
  {
    icon: React.ReactNode;
    label: string;
    color: string;
    bg: string;
    border: string;
    gradient: string;
  }
> = {
  ANDROID: {
    icon: <Smartphone size={18} />,
    label: 'Android',
    color: 'hsl(142 71% 40%)',
    bg: 'hsla(142 71% 40% / 0.12)',
    border: 'hsla(142 71% 40% / 0.3)',
    gradient: 'linear-gradient(135deg, hsla(142 71% 40% / 0.18), hsla(142 71% 40% / 0.04))',
  },
  IOS: {
    icon: <Apple size={18} />,
    label: 'iOS',
    color: 'hsl(221 83% 58%)',
    bg: 'hsla(221 83% 58% / 0.12)',
    border: 'hsla(221 83% 58% / 0.3)',
    gradient: 'linear-gradient(135deg, hsla(221 83% 58% / 0.18), hsla(221 83% 58% / 0.04))',
  },
  OTHER: {
    icon: <HelpCircle size={18} />,
    label: 'Autre',
    color: 'hsl(38 92% 50%)',
    bg: 'hsla(38 92% 50% / 0.12)',
    border: 'hsla(38 92% 50% / 0.3)',
    gradient: 'linear-gradient(135deg, hsla(38 92% 50% / 0.18), hsla(38 92% 50% / 0.04))',
  },
};

/* -------------------------------------------------------------------------- */
/*                              Color Constants                               */
/* -------------------------------------------------------------------------- */

export const CHART_COLORS = [
  'hsl(217 91% 60%)',
  'hsl(142 71% 45%)',
  'hsl(262 83% 58%)',
  'hsl(38 92% 50%)',
  'hsl(0 84% 60%)',
  'hsl(173 58% 39%)',
  'hsl(291 64% 42%)',
  'hsl(199 89% 48%)',
];

export const RANK_STYLES: Record<
  number,
  { bg: string; color: string; label: string }
> = {
  0: { bg: 'hsla(45 100% 50% / 0.15)', color: 'hsl(45 100% 45%)', label: '🥇' },
  1: { bg: 'hsla(0 0% 70% / 0.15)',    color: 'hsl(0 0% 55%)',    label: '🥈' },
  2: { bg: 'hsla(25 70% 50% / 0.15)',  color: 'hsl(25 70% 45%)',  label: '🥉' },
};
