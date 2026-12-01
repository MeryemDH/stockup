import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { hashValue as hashValueHelper } from 'src/utils/helpers/auth.helper';

@Injectable()
export class HashValueHelper {
  constructor(private readonly configService: ConfigService) {}
  async hashValue(value: string): Promise<string> {
    const rounds = this.configService.get<number>('auth.bcryptRounds') ?? 12;
    return hashValueHelper(value, rounds);
  }
}
