/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { motion } from 'framer-motion';
import { Button } from '@shared/components/ui/button';
import { StockBadge } from '@shared/components/ui/stock-badge';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { Pencil, Trash2 } from 'lucide-react';
import { ProductNode } from '../types';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import i18n from '@i18n/index';
import fallback from '@assets/fallback.svg';
import { Image } from '@shared/components/ui/image';

/* -------------------------------------------------------------------------- */
/*                                    Types                                   */
/* -------------------------------------------------------------------------- */

type ProductsGridProps = {
  data: ProductNode[];
  onEdit?: (id: string) => void;
  onDelete?: (id: string) => void;
};

/* -------------------------------------------------------------------------- */
/*                               Component                                   */
/* -------------------------------------------------------------------------- */
export function ProductsGrid({ data, onEdit, onDelete }: ProductsGridProps) {
 /******************************* RENDERING ******************************* */
  return (
    <motion.div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 p-4"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.06 } }
      }}
    >
      {data.map((product) => (
        <motion.div
          key={product.id}
          className="glass-card overflow-hidden flex flex-col min-h-full"
          variants={{
            hidden: { opacity: 0, y: 16, scale: 0.97 },
            visible: {
              opacity: 1,
              y: 0,
              scale: 1,
              transition: { duration: 0.25, ease: 'easeOut' }
            }
          }}
        >
          <Image
            src={product.images[0]?.url}
            fallbackSrc={fallback}
            alt={getLocalizedText({
              text: product.productDisplayName,
              language: i18n.language
            })}
            className="w-full aspect-square object-cover"
          />
          <div className="p-4 flex flex-col flex-1">
            <h4 className="font-bold truncate">
              {getLocalizedText({
                text: product.productDisplayName,
                language: i18n.language
              })}
            </h4>
            <p className="text-lg font-extrabold mt-1">
              {formatCurrency(product.price)}
            </p>
            <div className="mt-auto pt-3 flex items-center justify-between">
              <StockBadge stock={product.stock} stockStatus={product.stockStatus} />
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-7 w-7 bg-(--accent) text-(--accent-foreground)"
                  onClick={() => onEdit?.(product.id)}
                >
                  <Pencil className="h-3.5 w-3.5" />
                </Button>
                <Button
                  variant="destructive"
                  size="icon"
                  className="h-7 w-7 bg-(--destructive-subtle) text-(--destructive)"
                  onClick={() => onDelete?.(product.id)}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}
