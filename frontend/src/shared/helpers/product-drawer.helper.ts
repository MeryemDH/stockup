/* -------------------------------------------------------------------------- */
/*                                Dependencies                                */
/* -------------------------------------------------------------------------- */
import type { ProductNode } from '@features/products/types';
import type { UploadedImage } from '@lib/cloudinary';
import { toMultiLang } from '@shared/helpers/convert-to-multiLang.helper';
import type { localizedText } from '@shared/types/translation';
import type { ProductFormValues } from '@shared/schemas/product-form-values.schema';
import { stripHtmlAll } from './strip-html-helper';
import { SaleUnit, StockStatus } from '@shared/types/enum';

/*-------------------------------------------------------------------------- */
/*                                Types                                       */
/*-------------------------------------------------------------------------- */
export type ProductBasePayload = {
  displayNameInFr: string;
  displayNameInAr: string;
  descriptionInFr?: string;
  descriptionInAr?: string;
  price: number;
  stock: number;
  maxQuantityPerOrder?: number | null;
  isActive: boolean;
  categoryIds: string[];
  lowStockThreshold: number;
  stockStatus: StockStatus;
  saleUnit: SaleUnit;
};

/* -------------------------------------------------------------------------- */
/*                                Constants                                   */
/* -------------------------------------------------------------------------- */

export const PRODUCT_EMPTY_DEFAULTS: ProductFormValues = {
  names: { fr: '', ar: '' },
  descriptions: { fr: '', ar: '' },
  price: NaN,
  stock: NaN,
  maxQuantityPerOrder: undefined,
  images: [],
  isActive: true,
  categoryIds: [],
  stockStatus: StockStatus.IN_STOCK,
  saleUnit: SaleUnit.PIECE,
  lowStockThreshold: NaN
};

/* -------------------------------------------------------------------------- */
/*                                Helpers                                     */
/* -------------------------------------------------------------------------- */

/**
 * Builds a ProductFormValues object from a ProductNode object.
 *
 * This function takes a ProductNode object and returns a ProductFormValues
 * object with the following properties:
 * - names: the multi-lingual display name of the product
 * - descriptions: the multi-lingual description of the product
 * - price: the price of the product
 * - stock: the stock quantity of the product
 * - images: the sorted list of image urls of the product
 * - isActive: the active status of the product
 * - categoryIds: the list of category ids of the product
 *
 * @param product - the ProductNode object to build the defaults from
 * @returns a ProductFormValues object
 */
function translationsToMultiLang(text: localizedText | null | undefined) {
  const result = { fr: '', ar: '' };
  if (!text) return result;
  for (const t of text.translations ?? []) {
    const code = t.language?.code?.toLowerCase();
    if (code === 'fr' || code === 'ar') {
      result[code as 'fr' | 'ar'] = t.text;
    }
  }
  return result;
}

export function buildProductEditDefaults(
  product: ProductNode
): ProductFormValues {
  const names = toMultiLang(product.productDisplayName);
  const descriptions = translationsToMultiLang(product.description);

  return {
    names: { fr: names.fr ?? '', ar: names.ar ?? '' },
    descriptions: {
      fr: descriptions.fr ?? '',
      ar: descriptions.ar ?? ''
    },
    price: product.price,
    stock: product.stock,
    maxQuantityPerOrder: product.maxQuantityPerOrder ?? undefined,
    images: [...(product.images ?? [])]
      .sort((a, b) => a.order - b.order)
      .map((img) => img.url),
    isActive: product.isActive,
    categoryIds: product.categories.map((c) => c.id),
    stockStatus: product.stockStatus ?? StockStatus.IN_STOCK,
    saleUnit: product.saleUnit ?? SaleUnit.PIECE,
    lowStockThreshold: product.lowStockThreshold ?? 1
  };
}

/**
 * Builds a ProductBasePayload object from a ProductFormValues object.
 *
 * This function takes a ProductFormValues object and returns a ProductBasePayload
 * object with the following properties:
 * - displayNameInFr: the french display name of the product
 * - displayNameInEn: the english display name of the product
 * - displayNameInAr: the arabic display name of the product
 * - descriptionInFr: the french description of the product (cleaned from HTML)
 * - descriptionInEn: the english description of the product (cleaned from HTML)
 * - descriptionInAr: the arabic description of the product (cleaned from HTML)
 * - price: the price of the product
 * - stock: the stock quantity of the product
 * - isActive: the active status of the product
 * - categoryIds: the list of category ids of the product
 *
 * @param values - the ProductFormValues object to build the payload from
 * @returns a ProductBasePayload object
 */
export function buildProductBasePayload(
  values: ProductFormValues
): ProductBasePayload {
  return {
    displayNameInFr: values.names.fr,
    displayNameInAr: values.names.ar,
    descriptionInFr: stripHtmlAll(values.descriptions.fr ?? '').trim(),
    descriptionInAr: stripHtmlAll(values.descriptions.ar ?? '').trim(),
    price: values.price,
    stock: values.stock,
    maxQuantityPerOrder: Number.isFinite(values.maxQuantityPerOrder)
      ? values.maxQuantityPerOrder
      : undefined,
    isActive: values.isActive,
    categoryIds: values.categoryIds,
    lowStockThreshold: values.lowStockThreshold as number,
    stockStatus: values.stockStatus,
    saleUnit: values.saleUnit
  };
}

/**
 * Builds an array of UploadedImage objects from the given parameters.
 *
 * This function takes a ProductNode object, a list of image URLs, a list of
 * uploaded images, and a generic error message string. It returns an array of
 * UploadedImage objects, where each object contains the cloudinaryId, url, and order
 * of the image.
 *
 * The function first normalizes the image URLs by replacing data URLs with the
 * corresponding URLs of the uploaded images. It then maps the normalized URLs to their
 * respective UploadedImage objects. If an image URL does not exist in the uploaded images,
 * the function throws an error.
 */

export function buildProductImagesPayload({
  product,
  imageUrls,
  uploaded,
  genericErrorMessage
}: {
  product: ProductNode;
  imageUrls: string[];
  uploaded: UploadedImage[];
  genericErrorMessage: string;
}): UploadedImage[] {
  let uploadIndex = 0;
  const normalizedUrls = (imageUrls ?? []).map((url) => {
    if (typeof url === 'string' && url.startsWith('data:')) {
      const next = uploaded[uploadIndex];
      uploadIndex += 1;
      if (!next) throw new Error(genericErrorMessage);
      return next.url;
    }
    return url;
  });

  if (uploadIndex !== uploaded.length) {
    throw new Error(genericErrorMessage);
  }

  const existingByUrl = new Map(
    (product.images ?? []).map((img) => [img.url, img] as const)
  );
  const uploadedByUrl = new Map(uploaded.map((img) => [img.url, img] as const));

  return normalizedUrls.map((url, order) => {
    const existing = existingByUrl.get(url);
    if (existing) {
      return { cloudinaryId: existing.cloudinaryId, url: existing.url, order };
    }

    const fresh = uploadedByUrl.get(url);
    if (fresh) {
      return { cloudinaryId: fresh.cloudinaryId, url: fresh.url, order };
    }
    const existingUrls = [...existingByUrl.keys()];
    const uploadedUrls = [...uploadedByUrl.keys()];

    throw new Error(
      `[buildProductImagesPayload] URL introuvable à l'index ${order}:\n` +
        `  ↳ URL reçue    : "${url}"\n` +
        `  ↳ URLs existantes (${existingUrls.length}) :\n${existingUrls.map((u) => `      - ${u}`).join('\n')}\n` +
        `  ↳ URLs uploadées (${uploadedUrls.length}) :\n${uploadedUrls.length ? uploadedUrls.map((u) => `      - ${u}`).join('\n') : '      (aucune)'}`
    );
  });
}
