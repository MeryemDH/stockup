/* -------------------------------------------------------------------------- */
/*                                   Dependencies                             */
/* -------------------------------------------------------------------------- */

import { apiClient } from './api-client';
import axios from 'axios';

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

/* -------------------------------------------------------------------------- */
/*                                  Constants                                 */
/* -------------------------------------------------------------------------- */

const CLOUDINARY_UPLOAD_URL = `https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUDINARY_CLOUD_NAME}/image/upload`;

/* -------------------------------------------------------------------------- */
/*                           Get Cloudinary Signature                         */
/* -------------------------------------------------------------------------- */

async function getSignature(folder: string): Promise<{
  signature: string;
  timestamp: number;
  upload_preset: string;
}> {
  try {
    const { data } = await apiClient.get('/upload/signature', {
      params: {
        upload_preset: import.meta.env.VITE_CLOUDINARY_UPLOAD_PRESET,
        folder
      }
    });
    console.log('✅ [getSignature] Response:', data);
    return data;
  } catch (error) {
    console.error('❌ [getSignature] Error:', error);
    if (axios.isAxiosError(error)) {
      throw new Error(
        error.response?.data?.message ?? 'Échec de récupération de la signature'
      );
    }
    throw new Error('Erreur inattendue lors de la signature');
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
  console.log(
    `📤 [uploadSingleImage] Upload image: ${file.name}, order: ${order}`
  );
  const { signature, timestamp, upload_preset } = await getSignature(folder);
  console.log('🔑 Signature reçue:', { signature, timestamp, upload_preset });

  const formData = new FormData();
  formData.append('file', file);
  formData.append('signature', signature);
  formData.append('timestamp', String(timestamp));
  formData.append('api_key', import.meta.env.VITE_CLOUDINARY_API_KEY);
  formData.append('upload_preset', upload_preset);
  formData.append('folder', folder);

  try {
    const { data } = await axios.post(CLOUDINARY_UPLOAD_URL, formData);
    return {
      cloudinaryId: data.public_id,
      url: data.secure_url,
      order
    };
  } catch (error) {
    console.error('❌ [Cloudinary] Upload failed:', error);

    if (axios.isAxiosError(error)) {
      const cloudinaryError = error.response?.data as CloudinaryErrorResponse;
      throw new Error(
        cloudinaryError?.error?.message ??
          `Échec de l'upload pour: ${file.name}`
      );
    }
    throw new Error(`Erreur inattendue pour: ${file.name}`);
  }
}

/* -------------------------------------------------------------------------- */
/*                          Upload Multi Images                               */
/* -------------------------------------------------------------------------- */

export async function uploadProductImages(
  files: File[],
  folder = 'products'
): Promise<UploadedImage[]> {
  console.log('🖼️ [uploadProductImages] Fichiers reçus:', files);

  if (files.length === 0) throw new Error('Aucun fichier fourni');
  if (files.length > 5) throw new Error('Maximum 5 images autorisées');

  const results = await Promise.allSettled(
    files.map((file, index) => uploadSingleImage(file, index, folder))
  );
  console.log('📊 Résultats upload:', results);

  const failed = results.filter(
    (r) => r.status === 'rejected'
  ) as PromiseRejectedResult[];

  if (failed.length > 0) {
    console.error('❌ Upload échoué:', failed);

    const messages = failed.map((f) => f.reason?.message).join(', ');
    throw new Error(`${failed.length} image(s) échouée(s): ${messages}`);
  }

  const success = (results as PromiseFulfilledResult<UploadedImage>[]).map(
    (r) => r.value
  );

  console.log('✅ Upload réussi:', success);

  return success;
}
