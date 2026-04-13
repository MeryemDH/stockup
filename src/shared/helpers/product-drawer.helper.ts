import type { ProductNode } from '@features/products/types';
import type { UploadedImage } from '@lib/cloudinary';
import { toMultiLang } from '@shared/helpers/convert-to-multiLang.helper';
import { stripHtmlAll } from '@shared/helpers/strip-html-helper';
import type { ProductFormValues } from '@shared/schemas/product-form-values.schema';

export type ProductBasePayload = {
  displayNameInFr: string;
  displayNameInEn: string;
  displayNameInAr: string;
  descriptionInFr?: string;
  descriptionInEn?: string;
  descriptionInAr?: string;
  price: number;
  stock: number;
  isActive: boolean;
  categoryIds: string[];
};

export const PRODUCT_EMPTY_DEFAULTS: ProductFormValues = {
  names: { fr: '', en: '', ar: '' },
  descriptions: { fr: '', en: '', ar: '' },
  price: undefined as unknown as number,
  stock: undefined as unknown as number,
  imageUrls: [],
  isActive: true,
  categoryIds: []
};

export function buildProductEditDefaults(product: ProductNode): ProductFormValues {
  const sortedImageUrls = (product.images ?? [])
    .slice()
    .sort((a, b) => a.order - b.order)
    .map((img) => img.url);

  const names = toMultiLang(product.productDisplayName);
  const descriptions = toMultiLang(product.description);

  return {
    names: { fr: names.fr ?? '', en: names.en ?? '', ar: names.ar ?? '' },
    descriptions: {
      fr: descriptions.fr ?? '',
      en: descriptions.en ?? '',
      ar: descriptions.ar ?? ''
    },
    price: product.price,
    stock: product.stock,
    imageUrls: sortedImageUrls,
    isActive: product.isActive,
    categoryIds: product.categories.map((c) => c.id)
  };
}

export function buildProductBasePayload(values: ProductFormValues): ProductBasePayload {
  const cleanOptional = (html: string): string | undefined => {
    const cleaned = stripHtmlAll(html ?? '').trim();
    return cleaned ? cleaned : undefined;
  };

  return {
    displayNameInFr: values.names.fr,
    displayNameInEn: values.names.en,
    displayNameInAr: values.names.ar,
    descriptionInFr: cleanOptional(values.descriptions.fr),
    descriptionInEn: cleanOptional(values.descriptions.en),
    descriptionInAr: cleanOptional(values.descriptions.ar),
    price: values.price,
    stock: values.stock,
    isActive: values.isActive,
    categoryIds: values.categoryIds
  };
}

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

    throw new Error(genericErrorMessage);
  });
}
