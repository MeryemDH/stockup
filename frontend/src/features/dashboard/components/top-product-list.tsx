import { useTranslation } from 'react-i18next';
import { Package } from 'lucide-react';
import type { TopProduct } from '../hooks/useDashboardStats';
import { router } from '@shared/provider/RouterProvider';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';

interface Props {
  products: TopProduct[];
}

export function TopProductsList({ products }: Props) {
  const { t } = useTranslation();

  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          padding: '16px 20px',
          borderBottom: '1px solid var(--border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}
      >
        <h3
          style={{
            fontFamily: 'var(--font)',
            fontWeight: 700,
            fontSize: '16px',
            color: 'var(--foreground)',
            margin: 0
          }}
        >
          {t('dashboard.topProducts')}
        </h3>
        <button
          type="button"
          onClick={() => router.navigate({ to: '/products' })}
          style={{
            background: 'transparent',
            border: '1px solid var(--border)',
            borderRadius: 'var(--radius)',
            padding: '5px 12px',
            color: 'var(--muted-foreground)',
            fontFamily: 'var(--font)',
            fontWeight: 600,
            fontSize: '12px',
            cursor: 'pointer'
          }}
        >
          {t('dashboard.viewAll')}
        </button>
      </div>
      <div>
        {products.map((p, i) => (
          <div
            key={p.id}
            onClick={() => router.navigate({ to: '/products' })}
            style={{
              padding: '12px 20px',
              borderBottom:
                i < products.length - 1 ? '1px solid var(--border)' : 'none',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              cursor: 'pointer',
              transition: 'background 0.15s'
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = 'var(--accent)')
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = 'transparent')
            }
          >
            <span
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 800,
                fontSize: '13px',
                color: i < 3 ? 'var(--primary)' : 'var(--muted-foreground)',
                width: 16,
                textAlign: 'center',
                flexShrink: 0
              }}
            >
              {i + 1}
            </span>
            {p.imageUrl ? (
              <img
                src={p.imageUrl}
                alt={p.name}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 'var(--radius)',
                  objectFit: 'cover',
                  border: '1px solid var(--border)',
                  flexShrink: 0
                }}
              />
            ) : (
              <div
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 'var(--radius)',
                  background: 'var(--muted)',
                  flexShrink: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}
              >
                <Package
                  size={16}
                  style={{ color: 'var(--muted-foreground)' }}
                />
              </div>
            )}
            <div style={{ flex: 1, minWidth: 0 }}>
              <p
                style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 600,
                  fontSize: '13px',
                  color: 'var(--foreground)',
                  margin: 0,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              >
                {p.name}
              </p>
              <span
                style={{
                  fontFamily: 'var(--font)',
                  fontSize: '11px',
                  color: 'var(--muted-foreground)'
                }}
              >
                {p.sales} {t('dashboard.sales')}
              </span>
            </div>
            <span
              style={{
                fontFamily: 'var(--font)',
                fontWeight: 700,
                fontSize: '13px',
                color: 'hsl(var(--foreground))',
                flexShrink: 0
              }}
            >
              {formatCurrency(p.revenue)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
