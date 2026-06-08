import { useTranslation } from 'react-i18next';
import { mockProducts } from '../mock-data';
import { Progress } from '@shared/components/ui/progress';

export function TopProducts() {
  const { t } = useTranslation();

  const sorted = [...mockProducts]
    .sort((a, b) => b.stock - a.stock)
    .slice(0, 5);

  const maxStock = sorted[0]?.stock || 1;

  return (
    <div className="glass-card p-5">
      <h3 className="font-heading font-semibold text-(--foreground) mb-4">
        {t('dashboard.topProducts')}
      </h3>
      <div className="space-y-4">
        {sorted.map((product, i) => (
          <div key={product.id} className="flex items-center gap-3">
            <span className="text-xs font-bold text-(--muted-foreground) w-5">
              {i + 1}
            </span>
            <img
              src={product.images[0]?.url}
              alt={product.productDisplayName.originalText}
              className="h-8 w-8 rounded-md object-cover"
            />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{product.productDisplayName.originalText}</p>
              <Progress
                value={(product.stock / maxStock) * 100}
                className="h-1.5 mt-1 bg-(--muted)"
              />
            </div>
            <span className="text-sm font-semibold text-(--muted-foreground)">
              {product.stock}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
