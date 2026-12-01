import React, { useState, useRef, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { OverviewTab } from '../components/overview/overview-tab';
import { ProductsTab } from '../components/products/product-tab';
import { OrdersTab } from '../components/orders/orders-tab';
import { CustomersTab } from '../components/customers/customer-tab';

export default function DashboardPage() {
  const { i18n } = useTranslation();
  const [active, setActive] = useState(0);
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [monthOpen, setMonthOpen] = useState(false);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const monthRef = useRef<HTMLDivElement>(null);

  const MONTHS = Array.from({ length: 12 }, (_, i) =>
    i18n.t(`dashboard.months.${i + 1}`)
  );

  const TABS = [
    {
      label: i18n.t('dashboard.tabs.overview'),
      icon: LayoutDashboard,
      Comp: OverviewTab
    },
    {
      label: i18n.t('dashboard.tabs.products'),
      icon: Package,
      Comp: ProductsTab
    },
    {
      label: i18n.t('dashboard.tabs.orders'),
      icon: ShoppingCart,
      Comp: OrdersTab
    },
    {
      label: i18n.t('dashboard.tabs.customers'),
      icon: Users,
      Comp: CustomersTab
    }
  ];

  const Active = TABS[active].Comp as React.ComponentType<{
    month: number;
    year: number;
  }>;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (monthRef.current && !monthRef.current.contains(e.target as Node)) {
        setMonthOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
      style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}
    >
      {/* Header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'space-between'
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 900,
              fontSize: '22px',
              color: 'var(--foreground)',
              margin: 0
            }}
          >
            {i18n.t('dashboard.title')}
          </h1>
          <p
            style={{
              fontFamily: 'var(--font)',
              fontWeight: 400,
              fontSize: '13px',
              color: 'var(--muted-foreground)',
              margin: '4px 0 0'
            }}
          >
            {i18n.t('dashboard.welcomeAdmin')}
          </p>
        </div>

        {/* Month selector */}
        <div ref={monthRef} style={{ position: 'relative' }}>
          {/* Trigger */}
          <button
            type="button"
            onClick={() => setMonthOpen((v) => !v)}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '9px 14px',
              width: 228,
              background: 'var(--card)',
              border: `1px solid ${monthOpen ? 'var(--primary)' : 'var(--border)'}`,
              borderRadius: 'var(--radius)',
              boxShadow: monthOpen
                ? '0 0 0 3px var(--badge-active-bg)'
                : '0 1px 4px rgba(0,0,0,0.06)',
              cursor: 'pointer',
              transition: 'border-color 0.15s, box-shadow 0.15s'
            }}
          >
            <CalendarDays
              size={15}
              style={{ color: 'var(--primary)', flexShrink: 0 }}
            />
            <span
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 600,
                fontSize: '13px',
                color: 'var(--foreground)',
                flex: 1,
                textAlign: 'left'
              }}
            >
              {MONTHS[selectedMonth - 1]} {selectedYear}
            </span>
            <ChevronDown
              size={14}
              style={{
                color: 'var(--muted-foreground)',
                flexShrink: 0,
                transform: monthOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                transition: 'transform 0.2s'
              }}
            />
          </button>

          {/* Dropdown panel */}
          {monthOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.14, ease: 'easeOut' }}
              style={{
                position: 'absolute',
                top: 'calc(100% + 6px)',
                right: 0,
                background: 'var(--card)',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                boxShadow: '0 8px 28px rgba(0,0,0,0.13)',
                padding: 6,
                zIndex: 50,
                width: 228
              }}
            >
              {/* Year navigator */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '4px 4px 8px',
                  borderBottom: '1px solid var(--border)',
                  marginBottom: 6
                }}
              >
                <button
                  type="button"
                  onClick={() => setSelectedYear((y) => y - 1)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 'var(--radius)',
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--muted-foreground)',
                    transition: 'background 0.12s, color 0.12s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--muted)';
                    e.currentTarget.style.color = 'var(--foreground)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--muted-foreground)';
                  }}
                >
                  <ChevronLeft size={13} />
                </button>
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontWeight: 800,
                    fontSize: '14px',
                    color: 'var(--foreground)',
                    letterSpacing: '-0.3px'
                  }}
                >
                  {selectedYear}
                </span>
                <button
                  type="button"
                  onClick={() => setSelectedYear((y) => y + 1)}
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: 'var(--radius)',
                    background: 'transparent',
                    border: '1px solid var(--border)',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: 'var(--muted-foreground)',
                    transition: 'background 0.12s, color 0.12s'
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.background = 'var(--muted)';
                    e.currentTarget.style.color = 'var(--foreground)';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.background = 'transparent';
                    e.currentTarget.style.color = 'var(--muted-foreground)';
                  }}
                >
                  <ChevronRight size={13} />
                </button>
              </div>

              {/* Month grid */}
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1fr 1fr',
                  gap: 2
                }}
              >
                {MONTHS.map((m, i) => {
                  const month = i + 1;
                  const isSel = selectedMonth === month;
                  return (
                    <button
                      key={i}
                      type="button"
                      onClick={() => {
                        setSelectedMonth(month);
                        setMonthOpen(false);
                      }}
                      style={{
                        fontFamily: 'var(--font)',
                        fontSize: '12px',
                        fontWeight: isSel ? 700 : 400,
                        color: isSel ? 'var(--primary)' : 'var(--foreground)',
                        background: isSel
                          ? 'var(--badge-active-bg)'
                          : 'transparent',
                        border: isSel
                          ? '1px solid var(--primary)30'
                          : '1px solid transparent',
                        borderRadius: 'calc(var(--radius) - 2px)',
                        padding: '7px 6px',
                        cursor: 'pointer',
                        textAlign: 'center',
                        transition: 'background 0.12s'
                      }}
                      onMouseEnter={(e) => {
                        if (!isSel)
                          e.currentTarget.style.background = 'var(--muted)';
                      }}
                      onMouseLeave={(e) => {
                        if (!isSel)
                          e.currentTarget.style.background = 'transparent';
                      }}
                    >
                      {m}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* Pill tab switcher */}
      <div
        style={{
          display: 'inline-flex',
          flexWrap: 'wrap',
          gap: '2px',
          padding: '4px',
          background: 'var(--muted)',
          borderRadius: 'calc(var(--radius) + 4px)',
          border: '1px solid var(--border)',
          alignSelf: 'flex-start'
        }}
      >
        {TABS.map((tab, i) => {
          const Icon = tab.icon;
          const isActive = active === i;
          return (
            <button
              key={i}
              type="button"
              onClick={() => setActive(i)}
              style={{
                position: 'relative',
                display: 'flex',
                alignItems: 'center',
                gap: '7px',
                padding: '8px 16px',
                background: 'transparent',
                border: 'none',
                borderRadius: 'var(--radius)',
                color: isActive
                  ? 'var(--foreground)'
                  : 'var(--muted-foreground)',
                fontFamily: 'var(--font)',
                fontWeight: isActive ? 700 : 500,
                fontSize: '13px',
                cursor: 'pointer',
                zIndex: 1,
                transition: 'color 0.2s'
              }}
              onMouseEnter={(e) => {
                if (!isActive)
                  e.currentTarget.style.color = 'var(--foreground)';
              }}
              onMouseLeave={(e) => {
                if (!isActive)
                  e.currentTarget.style.color = 'var(--muted-foreground)';
              }}
            >
              {isActive && (
                <motion.div
                  layoutId="tab-pill"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'var(--card)',
                    borderRadius: 'var(--radius)',
                    border: '1px solid var(--border)',
                    boxShadow: '0 1px 6px rgba(0,0,0,0.08)'
                  }}
                  transition={{ type: 'spring', bounce: 0.18, duration: 0.38 }}
                />
              )}
              <Icon
                size={15}
                style={{
                  position: 'relative',
                  zIndex: 1,
                  color: isActive ? 'var(--primary)' : 'currentColor',
                  transition: 'color 0.2s'
                }}
              />
              <span style={{ position: 'relative', zIndex: 1 }}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tab content with fade + slide transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={active}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18, ease: 'easeOut' }}
        >
          <Active month={selectedMonth} year={selectedYear} />
        </motion.div>
      </AnimatePresence>
    </motion.div>
  );
}
