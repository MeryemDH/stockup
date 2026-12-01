/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */

import type { ProductNode } from '../../features/products/types';
import type { StockStatus } from '@shared/types/enum';
import { getProducts } from '../../features/products/api/get-products';
import { getLocalizedText } from '@shared/helpers/translate-to-local-language';
import { stripHtmlAll } from '@shared/helpers/strip-html-helper';
import { downloadCsvFile, type CsvRow } from '@shared/helpers/csv-export.helper';


/* -------------------------------------------------------------------------- */
/*                                Types                                       */
/* -------------------------------------------------------------------------- */
export type ProductsExportFilters = {
  search?: unknown;
  stockStatus?: unknown;
  isActive?: unknown;
  category?: unknown;
};

/* -------------------------------------------------------------------------- */
/*                                   helper                                   */
/* -------------------------------------------------------------------------- */
/**
 * Export all products to a CSV file.
 *
 * @param filters - Filters to apply to the products list.
 * @param language - Language to use for localized text.
 * @param filenamePrefix - Prefix for the filename (default is 'products').
 * @param delimiter - Delimiter to use for the CSV file (default is ';').
 * @returns A promise that resolves when the CSV file is downloaded.
 */
export async function exportAllProductsCsv({
  filters,
  language,
  filenamePrefix = 'products',
  delimiter = ';'
}: {
  filters: ProductsExportFilters;
  language: string;
  filenamePrefix?: string;
  delimiter?: string;
}) {
  const EXPORT_PAGE_SIZE = 200;

  const baseParams: {
    search?: string;
    stockStatus?: StockStatus;
    isActive?: boolean;
    category?: string;
  } = {};

  if (filters.search) baseParams.search = String(filters.search);
  if (filters.stockStatus)
    baseParams.stockStatus = filters.stockStatus as StockStatus;
  if (filters.isActive) baseParams.isActive = filters.isActive === 'true';
  if (filters.category) baseParams.category = String(filters.category);

  const all: ProductNode[] = [];
  let currentPage = 1;
  let totalCount = Number.POSITIVE_INFINITY;

  // Safety to avoid infinite loops if backend paging breaks.
  for (let guard = 0; guard < 1000; guard += 1) {
    const res = await getProducts({
      page: currentPage,
      limit: EXPORT_PAGE_SIZE,
      ...baseParams
    });

    const nodes = res?.data?.nodes ?? [];
    totalCount = res?.data?.pageInfo?.totalCount ?? totalCount;

    if (nodes.length === 0) break;
    all.push(...nodes);

    if (Number.isFinite(totalCount) && all.length >= totalCount) break;
    currentPage += 1;
  }

  const headers = [
    'name',
    'description',
    'price',
    'stock',
    'isActive',
    'stockStatus',
    'categories',
  ];

  const rows: CsvRow[] = all.map((p) => {
    const name = getLocalizedText({ text: p.productDisplayName, language }) ?? '';
    const descriptionRaw = getLocalizedText({ text: p.description, language }) ?? '';
    const description = stripHtmlAll(descriptionRaw);
    const categories = (p.categories ?? [])
      .map((c) => getLocalizedText({ text: c.categoryDisplayName, language }) ?? '')
      .filter(Boolean)
      .join(' | ');

    return {
      id: p.id,
      name,
      description,
      price: p.price,
      stock: p.stock,
      isActive: p.isActive,
      stockStatus: p.stockStatus,
      categories

    };
  });

  const date = new Date().toISOString().slice(0, 10);
  downloadCsvFile({
    filename: `${filenamePrefix}_${date}.csv`,
    headers,
    rows,
    delimiter
  });
}
