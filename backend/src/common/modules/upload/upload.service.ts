/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as crypto from 'crypto';
import { SignatureQueryDto } from './dto/signature-query';
import { SignatureResponseDto } from './dto/signature-response';

/* -------------------------------------------------------------------------- */
/*                                Upload Service                              */
/* -------------------------------------------------------------------------- */
@Injectable()
export class UploadService {
  constructor(private readonly config: ConfigService) {}

  async generateSignature(
    query: SignatureQueryDto,
  ): Promise<SignatureResponseDto> {
    const timestamp = Math.round(Date.now() / 1000);
    const apiSecret = this.config.getOrThrow<string>('cloudinary.apiSecret');

    const params: Record<string, string | number> = { timestamp };

    if (query.upload_preset) params.upload_preset = query.upload_preset;
    if (query.folder) params.folder = query.folder;
    if (query.public_id) params.public_id = query.public_id;

    const signature = this.signParams(params, apiSecret);

    return {
      signature,
      timestamp,
      ...(query.upload_preset && { upload_preset: query.upload_preset }),
    };
  }

  async deleteImage(publicId: string): Promise<void> {
    const trimmedPublicId = publicId.trim();
    if (!trimmedPublicId) return;

    const cloudName = this.config.getOrThrow<string>('cloudinary.cloudName');
    const apiKey = this.config.getOrThrow<string>('cloudinary.apiKey');
    const apiSecret = this.config.getOrThrow<string>('cloudinary.apiSecret');
    const timestamp = Math.round(Date.now() / 1000);
    const params: Record<string, string | number> = {
      invalidate: 'true',
      public_id: trimmedPublicId,
      timestamp,
    };
    const signature = this.signParams(params, apiSecret);
    const body = new URLSearchParams({
      api_key: apiKey,
      invalidate: 'true',
      public_id: trimmedPublicId,
      signature,
      timestamp: String(timestamp),
    });

    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/image/destroy`,
      {
        method: 'POST',
        body,
      },
    );

    if (!response.ok) {
      throw new Error(`Cloudinary delete failed with status ${response.status}`);
    }

    const payload = (await response.json()) as { result?: string };
    if (payload.result && !['ok', 'not found'].includes(payload.result)) {
      throw new Error(`Cloudinary delete failed: ${payload.result}`);
    }
  }

  private signParams(
    params: Record<string, string | number>,
    apiSecret: string,
  ): string {
    const toSign = Object.keys(params)
      .sort()
      .map((k) => `${k}=${params[k]}`)
      .join('&');

    return crypto
      .createHash('sha256')
      .update(toSign + apiSecret)
      .digest('hex');
  }
}
