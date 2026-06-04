/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Folder, CheckCircle2, Package, Loader2, Search } from 'lucide-react';
import { useGetCategories } from '@features/categories/api/get-categories';
import { useGetMobileProducts } from '../../../features/discounts/api/get-product-list';
import { Checkbox } from './checkbox';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { formatCurrency } from '@shared/helpers/convert-price-to-currency-fomat';
import { Label } from './label';
import { ProductListNode } from '@features/discounts/types';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */
type CategoryProductCascadeProps = {
  selectedCategoryIds: string[];
  selectedProductIds: string[];
  initialSelectedProducts?: ProductListNode[];
  onCategoryChange: (ids: string[]) => void;
  onProductChange: (ids: string[]) => void;
  error?: string;
};

/* -------------------------------------------------------------------------- */
/*                                 Component                                  */
/* -------------------------------------------------------------------------- */
export function CategoryProductCascade({
  selectedCategoryIds,
  selectedProductIds,
  initialSelectedProducts = [],
  onCategoryChange,
  onProductChange,
  error
}: CategoryProductCascadeProps) {
  const { t, i18n } = useTranslation();
  const [productSearch, setProductSearch] = useState('');
  // false = show only pre-selected products (edit mode), true = show fetched products
  const [hasInteracted, setHasInteracted] = useState(false);

  // Reset to initial view whenever a new discount is loaded for editing
  useEffect(() => {
    setHasInteracted(false);
    setProductSearch('');
  }, [initialSelectedProducts]);

  /* ─── Categories ─────────────────────────────────────────────────────────── */
  const { data: categoriesData } = useGetCategories({
    queryParamsInput: { limit: 100, isActive: true }
  });
  const categories = categoriesData?.data.nodes ?? [];

  const isInitialEditView =
    initialSelectedProducts.length > 0 && !hasInteracted;
  const showProductPanel =
    selectedCategoryIds.length > 0 || selectedProductIds.length > 0;

  /* ─── Products (dashboard API) ───────────────────────────────────────────── */
  const { data: productsData, isLoading: isLoadingProducts } =
    useGetMobileProducts({
      params: {
        limit: 50,
        ...(selectedCategoryIds.length > 0
          ? { categoryIds: selectedCategoryIds }
          : {}),
        ...(productSearch.trim() ? { search: productSearch.trim() } : {})
      },
      // Fetch when categories are selected (even in initial edit view) or after user interacts
      enabled:
        showProductPanel &&
        (selectedCategoryIds.length > 0 || !isInitialEditView)
    });
  const fetchedProducts = productsData?.data?.nodes ?? [];

  /* ─── Displayed products: selected first, then rest from fetched ─────────── */
  const baseProducts: ProductListNode[] = (() => {
    const searchFilter = (p: ProductListNode) => {
      if (!productSearch.trim()) return true;
      const name = getLocalizedText({
        text: p.productDisplayName,
        language: i18n.language
      });
      return name.toLowerCase().includes(productSearch.toLowerCase());
    };

    if (!isInitialEditView) return fetchedProducts;

    // Initial edit view: show pre-selected products + fetched non-selected from those categories
    const filteredInitial = initialSelectedProducts.filter(searchFilter);
    const initialIds = new Set(initialSelectedProducts.map((p) => p.id));
    const fetchedExtra = fetchedProducts
      .filter((p) => !initialIds.has(p.id))
      .filter(searchFilter);
    return [...filteredInitial, ...fetchedExtra];
  })();

  // Selected products pinned to the top
  const displayedProducts: ProductListNode[] = [
    ...baseProducts.filter((p) => selectedProductIds.includes(p.id)),
    ...baseProducts.filter((p) => !selectedProductIds.includes(p.id))
  ];

  /* ─── Derived state ──────────────────────────────────────────────────────── */
  const allSelected =
    displayedProducts.length > 0 &&
    displayedProducts.every((p) => selectedProductIds.includes(p.id));

  /* ─── Handlers ───────────────────────────────────────────────────────────── */
  const toggleCategory = (id: string) => {
    setHasInteracted(true);
    const next = selectedCategoryIds.includes(id)
      ? selectedCategoryIds.filter((c) => c !== id)
      : [...selectedCategoryIds, id];
    onCategoryChange(next);
    setProductSearch('');
  };

  const toggleProduct = (id: string) => {
    onProductChange(
      selectedProductIds.includes(id)
        ? selectedProductIds.filter((p) => p !== id)
        : [...selectedProductIds, id]
    );
  };

  /* ─── Render ─────────────────────────────────────────────────────────────── */
  return (
    <div className="space-y-4">
      {/* ── Step 1 — Categories ── */}
      <div>
        <div className="flex items-center gap-2 mb-2 text-xs font-semibold text-(--foreground)">
          <Folder className="h-3.5 w-3.5" />
          <Label required error={!!error}>
            {' '}
            {t('promos.selectCategories')}
          </Label>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => {
            const isSelected = selectedCategoryIds.includes(cat.id);
            const name = getLocalizedText({
              text: cat.categoryDisplayName,
              language: i18n.language
            });
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => toggleCategory(cat.id)}
                className={`inline-flex items-center gap-1 px-3 py-1 rounded-full border text-xs font-semibold transition-all ${
                  isSelected
                    ? 'border-(--primary) bg-(--primary)/15 text-(--primary)'
                    : error
                      ? 'border-(--destructive)/40 bg-(--accent) text-(--muted-foreground) hover:border-(--destructive) hover:text-(--destructive)'
                      : 'border-border bg-(--accent) text-(--muted-foreground) hover:border-(--primary)/40 hover:text-(--primary)'
                }`}
              >
                {name}
                {isSelected && <CheckCircle2 className="h-3 w-3" />}
              </button>
            );
          })}
        </div>
        {error && (
          <p className="text-xs text-(--destructive) animate-fade-in mt-1.5">
            {error}
          </p>
        )}
      </div>

      {/* ── Step 2 — Products ── */}
      {showProductPanel && (
        <div className="border border-border rounded-xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between px-3 py-2 bg-muted/40 border-b border-border">
            <span className="text-xs font-semibold text-(--foreground)">
              {isInitialEditView
                ? t('promos.selectedProducts')
                : t('promos.productsInCategories')}{' '}
              {!isLoadingProducts && (
                <span className="text-(--muted-foreground) font-normal">
                  ({displayedProducts.length})
                </span>
              )}
            </span>
            {displayedProducts.length > 0 && (
              <button
                type="button"
                onClick={() =>
                  onProductChange(
                    allSelected ? [] : displayedProducts.map((p) => p.id)
                  )
                }
                className="text-xs font-semibold text-(--primary) hover:bg-(--primary)/10 px-2 py-0.5 rounded transition-colors"
              >
                {allSelected ? t('promos.deselectAll') : t('promos.selectAll')}
              </button>
            )}
          </div>

          {/* Search bar */}
          <div className="px-3 py-2 border-b border-border bg-background">
            <div className="relative flex items-center">
              <Search className="absolute left-2.5 h-3.5 w-3.5 text-(--muted-foreground) pointer-events-none" />
              <input
                type="text"
                value={productSearch}
                onChange={(e) => setProductSearch(e.target.value)}
                placeholder={t('promos.searchProducts')}
                className="w-full pl-8 pr-3 py-1.5 text-xs rounded-xl border border-border bg-(--background) text-(--foreground) placeholder:text-(--muted-foreground) focus:outline-none focus:ring-1 focus:ring-(--primary) focus:border-(--primary) transition"
              />
            </div>
          </div>

          {/* Product list */}
          <div className="max-h-55 overflow-y-auto scrollbar-thin">
            {isLoadingProducts && !isInitialEditView ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-5 w-5 animate-spin text-(--muted-foreground)" />
              </div>
            ) : displayedProducts.length === 0 ? (
              <div className="flex flex-col items-center gap-2 py-6 text-xs text-(--muted-foreground)">
                <Package className="h-5 w-5" />
                {t('promos.noProductsInCategories')}
              </div>
            ) : (
              displayedProducts.map((product) => {
                const isSelected = selectedProductIds.includes(product.id);
                const name = getLocalizedText({
                  text: product.productDisplayName,
                  language: i18n.language
                });
                const imgUrl = product.images?.[0]?.url;
                return (
                  <div
                    key={product.id}
                    role="button"
                    tabIndex={0}
                    onClick={() => toggleProduct(product.id)}
                    onKeyDown={(e) =>
                      e.key === 'Enter' && toggleProduct(product.id)
                    }
                    className={`w-full flex items-center gap-3 px-3 py-2 border-b border-border last:border-b-0 text-left transition-colors cursor-pointer ${
                      isSelected ? 'bg-(--primary)/10' : 'hover:bg-(--accent)'
                    }`}
                  >
                    <Checkbox checked={isSelected} className="shrink-0" />
                    {imgUrl ? (
                      <img
                        src={imgUrl}
                        alt={name}
                        className="h-8 w-8 rounded object-cover shrink-0"
                      />
                    ) : (
                      <div className="h-8 w-8 rounded bg-muted flex items-center justify-center shrink-0">
                        <Package className="h-3.5 w-3.5 text-muted-foreground" />
                      </div>
                    )}
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-(--foreground) truncate">
                        {name}
                      </p>
                      <p className="text-xs text-(--muted-foreground)">
                        {formatCurrency(product.price)} · {product.stock}{' '}
                        {t('products.inStock')}
                      </p>
                    </div>
                    {isSelected && (
                      <CheckCircle2 className="h-4 w-4 text-(--primary) shrink-0" />
                    )}
                  </div>
                );
              })
            )}
          </div>

          {/* Footer — selected count */}
          {selectedProductIds.length > 0 && (
            <div className="flex items-center justify-between px-3 py-2 border-t border-border bg-muted/40 text-xs">
              <span className="font-semibold text-(--primary)">
                {selectedProductIds.length} {t('promos.productsSelected')}
              </span>
              <button
                type="button"
                onClick={() => onProductChange([])}
                className="text-(--muted-foreground) hover:text-(--foreground) transition-colors"
              >
                {t('promos.clearProducts')}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
