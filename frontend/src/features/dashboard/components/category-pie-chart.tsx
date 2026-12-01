import { useTranslation } from 'react-i18next';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts';
import type { CategorySale } from '../hooks/useDashboardStats';

interface Props {
  data: CategorySale[];
}

const DONUT_COLORS = [
  '#F08C00',
  'hsl(217 91% 60%)',
  'hsl(270 70% 60%)',
  'hsl(38 92% 50%)',
  'var(--muted-foreground)'
];

export function CategoryDonutChart({ data }: Props) {
  const { t } = useTranslation();
  return (
    <div
      style={{
        background: 'var(--card)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '20px'
      }}
    >
      <h3
        style={{
          fontFamily: 'var(--font)',
          fontWeight: 700,
          fontSize: '16px',
          color: 'var(--foreground)',
          margin: '0 0 16px'
        }}
      >
        {t('dashboard.categorySales')}
      </h3>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          flexWrap: 'wrap'
        }}
      >
        <div style={{ width: 180, height: 180, flexShrink: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                dataKey="percentage"
                paddingAngle={2}
              >
                {data.map((_, index) => (
                  <Cell
                    key={index}
                    fill={DONUT_COLORS[index % DONUT_COLORS.length]}
                  />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: 'var(--card)',
                  border: '1px solid var(--border)',
                  borderRadius: 'var(--radius)',
                  fontFamily: 'var(--font)',
                  fontSize: '12px'
                }}
                formatter={(value: number, name: string) => [`${value}%`, name]}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div
          style={{
            flex: 1,
            minWidth: 140,
            display: 'flex',
            flexDirection: 'column',
            gap: '8px'
          }}
        >
          {data.map((cat, index) => (
            <div
              key={index}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <div
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              >
                <div
                  style={{
                    width: 10,
                    height: 10,
                    borderRadius: '50%',
                    flexShrink: 0,
                    background: DONUT_COLORS[index % DONUT_COLORS.length]
                  }}
                />
                <span
                  style={{
                    fontFamily: 'var(--font)',
                    fontSize: '12px',
                    color: 'var(--foreground)'
                  }}
                >
                  {cat.name}
                </span>
              </div>
              <span
                style={{
                  fontFamily: 'var(--font)',
                  fontWeight: 700,
                  fontSize: '12px',
                  color: 'var(--foreground)'
                }}
              >
                {cat.percentage}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
