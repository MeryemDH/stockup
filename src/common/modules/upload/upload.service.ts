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
<<<<<<< HEAD
    if (query.public_id) params.public_id = query.public_id;
=======
>>>>>>> origin/main

    const toSign = Object.keys(params)
      .sort()
      .map((k) => `${k}=${params[k]}`)
      .join('&');

    const signature = crypto
      .createHash('sha256')
      .update(toSign + apiSecret)
      .digest('hex');

    return {
      signature,
      timestamp,
      ...(query.upload_preset && { upload_preset: query.upload_preset }),
    };
  }
}
