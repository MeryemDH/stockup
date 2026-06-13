/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */

import {
  BadRequestException,
  Injectable,
  Logger,
  ServiceUnavailableException,
} from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

/* -------------------------------------------------------------------------- */
/*                              TuniSMS Service                               */
/* -------------------------------------------------------------------------- */

type TunisiesmsResponse = {
  statusCode?: string;
  statusMsg?: string;
  messageId?: string;
};

const TUNISIESMS_REQUEST_TIMEOUT_MS = 10_000;

@Injectable()
export class TunisiesmsService {
  private readonly logger = new Logger(TunisiesmsService.name);

  constructor(private readonly configService: ConfigService) {}

  async sendSms(to: string, message: string): Promise<{ messageId?: string }> {
    const mobile = this.toTunisiesmsMobile(to);
    const url = this.buildUrl(mobile, message);
    const abortController = new AbortController();
    const timeout = setTimeout(
      () => abortController.abort(),
      TUNISIESMS_REQUEST_TIMEOUT_MS,
    );

    try {
      const response = await fetch(url, { signal: abortController.signal });
      const body = await response.text();
      const parsed = this.parseResponse(body);

      this.logger.log(
        `TuniSMS response: provider=tunisms status_code=${parsed.statusCode ?? 'unknown'} status_msg=${parsed.statusMsg ?? 'unknown'}`,
      );

      if (parsed.statusCode !== '200') {
        throw new ServiceUnavailableException(
          'OTP delivery is temporarily unavailable',
        );
      }

      return { messageId: parsed.messageId };
    } catch (error) {
      if (error instanceof BadRequestException) {
        throw error;
      }

      if (error instanceof ServiceUnavailableException) {
        throw error;
      }

      this.logger.warn(
        `TuniSMS request failed: provider=tunisms reason=${this.getFailureReason(error)}`,
      );
      throw new ServiceUnavailableException(
        'OTP delivery is temporarily unavailable',
      );
    } finally {
      clearTimeout(timeout);
    }
  }

  buildUrl(to: string, message: string): string {
    const baseUrl = this.configService.get<string>('tunisms.baseUrl');
    const apiKey = this.configService.get<string>('tunisms.apiKey');
    const sender = this.configService.get<string>('tunisms.sender');

    if (!baseUrl || !apiKey || !sender) {
      throw new ServiceUnavailableException(
        'OTP delivery is temporarily unavailable',
      );
    }

    const url = new URL(baseUrl);
    const params = new URLSearchParams({
      fct: 'sms',
      key: apiKey,
      mobile: this.toTunisiesmsMobile(to),
      sms: message,
      sender,
    });

    url.search = params.toString();
    return url.toString();
  }

  toTunisiesmsMobile(phoneNumber: string): string {
    const normalized = phoneNumber.trim().replace(/\s+/g, '');

    if (/^\+216\d{8}$/.test(normalized)) {
      return normalized.slice(1);
    }

    if (/^216\d{8}$/.test(normalized)) {
      return normalized;
    }

    throw new BadRequestException(
      'Phone number must be a Tunisian E.164 number',
    );
  }

  private parseResponse(xml: string): TunisiesmsResponse {
    return {
      statusCode: this.getTagValue(xml, 'status_code'),
      statusMsg: this.getTagValue(xml, 'status_msg'),
      messageId: this.getTagValue(xml, 'message_id'),
    };
  }

  private getTagValue(xml: string, tagName: string): string | undefined {
    const pattern = new RegExp(
      `<${tagName}>\\s*([^<]+?)\\s*</${tagName}>`,
      'i',
    );
    return pattern.exec(xml)?.[1]?.trim();
  }

  private getFailureReason(error: unknown): 'timeout' | 'request' {
    if (
      typeof error === 'object' &&
      error !== null &&
      'name' in error &&
      error.name === 'AbortError'
    ) {
      return 'timeout';
    }

    return 'request';
  }
}
