/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */

import axios from 'axios';
import { env } from '@configs/env';
import { apiClient } from './api-client';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

export type UploadedImage = {
  cloudinaryId: string;
  url: string;
  order: number;
};

type CloudinaryErrorResponse = {
  error?: { message: string };
};

export const CLOUDINARY_UPLOAD_ERROR_CODES = {
  SIGNATURE_FAILED: 'CLOUDINARY_SIGNATURE_FAILED',
  UPLOAD_FAILED: 'CLOUDINARY_UPLOAD_FAILED',
  INVALID_CLOUD_NAME: 'CLOUDINARY_INVALID_CLOUD_NAME',
  UNEXPECTED: 'CLOUDINARY_UNEXPECTED_ERROR'
} as const;

export type CloudinaryUploadErrorCode =
  (typeof CLOUDINARY_UPLOAD_ERROR_CODES)[keyof typeof CLOUDINARY_UPLOAD_ERROR_CODES];

export class CloudinaryUploadError extends Error {
  readonly code: CloudinaryUploadErrorCode;
  readonly details?: string;

  constructor(code: CloudinaryUploadErrorCode, details?: string) {
    super(code);
    this.name = 'CloudinaryUploadError';
    this.code = code;
    this.details = details;
  }
}

function getCloudinaryUploadErrorCode(
  message?: string
): CloudinaryUploadErrorCode {
  if (message?.toLowerCase().includes('cloud_name')) {
    return CLOUDINARY_UPLOAD_ERROR_CODES.INVALID_CLOUD_NAME;
  }

  return CLOUDINARY_UPLOAD_ERROR_CODES.UPLOAD_FAILED;
}

/* -------------------------------------------------------------------------- */
/*                                  Constants                                 */
/* -------------------------------------------------------------------------- */

const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${env.cloudinary.cloudName}/image/upload`;

/* -------------------------------------------------------------------------- */
/*                           Get Cloudinary Signature                         */
/* -------------------------------------------------------------------------- */

async function computeFileHash(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-1', buffer);
  return Array.from(new Uint8Array(hashBuffer))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('')
    .slice(0, 20);
}

async function getSignature(
  folder: string,
  publicId: string
): Promise<{
  signature: string;
  timestamp: number;
  upload_preset: string;
}> {
  try {
    const { data } = await apiClient.get('/upload/signature', {
      params: {
        upload_preset: env.cloudinary.uploadPreset,
        folder,
        public_id: publicId
      }
    });
    return data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new CloudinaryUploadError(
        CLOUDINARY_UPLOAD_ERROR_CODES.SIGNATURE_FAILED,
        error.response?.data?.message
      );
    }
    throw new CloudinaryUploadError(CLOUDINARY_UPLOAD_ERROR_CODES.UNEXPECTED);
  }
}

/* -------------------------------------------------------------------------- */
/*                           Upload Single Image                              */
/* -------------------------------------------------------------------------- */

async function uploadSingleImage(
  file: File,
  order: number,
  folder: string
): Promise<UploadedImage> {
  const fileHash = await computeFileHash(file);
  // Cloudinary prepends `folder` to `public_id` automatically, so public_id
  // must be the filename only — not `folder/filename` (causes path duplication).
  const publicId = fileHash;

  const { signature, timestamp, upload_preset } = await getSignature(
    folder,
    publicId
  );

  const formData = new FormData();
  formData.append('file', file);
  formData.append('signature', signature);
  formData.append('timestamp', String(timestamp));
  formData.append('api_key', env.cloudinary.apiKey);
  formData.append('upload_preset', upload_preset);
  formData.append('folder', folder);
  formData.append('public_id', publicId);

  try {
    const { data } = await axios.post(CLOUDINARY_UPLOAD_URL, formData);
    return {
      cloudinaryId: data.public_id,
      url: data.secure_url,
      order
    };
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const cloudinaryError = error.response?.data as CloudinaryErrorResponse;
      throw new CloudinaryUploadError(
        getCloudinaryUploadErrorCode(cloudinaryError?.error?.message),
        cloudinaryError?.error?.message
      );
    }
    throw new CloudinaryUploadError(
      CLOUDINARY_UPLOAD_ERROR_CODES.UNEXPECTED,
      file.name
    );
  }
}

/* -------------------------------------------------------------------------- */
/*                          Upload Multi Images                               */
/* -------------------------------------------------------------------------- */

export async function uploadNotificationImage(
  file: File,
  folder = 'notifications-assets'
): Promise<string> {
  const result = await uploadSingleImage(file, 0, folder);
  return result.url;
}

export async function uploadCategoryIcon(
  file: File,
  folder = 'categories'
): Promise<{ url: string; cloudinaryId: string }> {
  const result = await uploadSingleImage(file, 0, folder);
  return { url: result.url, cloudinaryId: result.cloudinaryId };
}

<<<<<<< HEAD
=======
export async function uploadHomeBannerImage(
  file: File,
  folder = 'home-banners'
): Promise<{ url: string; cloudinaryId: string }> {
  const result = await uploadSingleImage(file, 0, folder);
  return { url: result.url, cloudinaryId: result.cloudinaryId };
}

>>>>>>> main
export async function uploadProductImages(
  files: File[],
  folder = 'products'
): Promise<UploadedImage[]> {
  if (files.length === 0) throw new Error('CLOUDINARY_NO_FILES_PROVIDED');
  if (files.length > 5) throw new Error('CLOUDINARY_MAX_FILES_EXCEEDED');

  const hashes = await Promise.all(files.map(computeFileHash));

  const seen = new Set<string>();
  const dedupedFiles = files.filter((_, i) => {
    if (seen.has(hashes[i])) return false;
    seen.add(hashes[i]);
    return true;
  });

  if (dedupedFiles.length !== files.length) {
    console.warn(
      `[uploadProductImages] ${files.length - dedupedFiles.length} duplicate file(s) ignored`
    );
  }

  const results = await Promise.allSettled(
    dedupedFiles.map((file, index) => uploadSingleImage(file, index, folder))
  );

  const failed = results.filter(
    (r) => r.status === 'rejected'
  ) as PromiseRejectedResult[];

  if (failed.length > 0) {
    const messages = failed
      .map((f) =>
        f.reason instanceof CloudinaryUploadError
          ? f.reason.code
          : f.reason?.message
      )
      .join(', ');
    throw new Error(`CLOUDINARY_BATCH_UPLOAD_FAILED: ${messages}`);
  }

  return (results as PromiseFulfilledResult<UploadedImage>[]).map(
    (r) => r.value
  );
}
