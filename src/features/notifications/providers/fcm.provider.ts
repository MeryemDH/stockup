/* ************************************************************************** */
/*                                Dependencies                                */
/* ************************************************************************** */
import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import * as admin from 'firebase-admin';
import { LocalizedText } from '../interfaces/notification.interface';

/* -------------------------------------------------------------------------- */
/*                              FCM Provider                                  */
/* -------------------------------------------------------------------------- */

@Injectable()
export class FcmProvider implements OnModuleInit {
  private readonly logger = new Logger(FcmProvider.name);
  private app: admin.app.App | null = null;

  constructor(private readonly configService: ConfigService) {}

  onModuleInit() {
    const raw = this.configService.get<string>('FCM_SERVICE_ACCOUNT_JSON');
    if (!raw) {
      this.logger.warn(
        'FCM_SERVICE_ACCOUNT_JSON not set — push notifications disabled',
      );
      return;
    }
    try {
      const serviceAccount = JSON.parse(raw) as admin.ServiceAccount;
      this.app = admin.initializeApp({
        credential: admin.credential.cert(serviceAccount),
      });
      this.logger.log('Firebase Admin initialized');
    } catch {
      this.logger.error('Failed to parse FCM_SERVICE_ACCOUNT_JSON');
    }
  }

  /**
   * Send a multicast push to a list of device tokens.
   * The system notification uses French as the fallback (shown when the app is
   * in background/killed). All three language variants are included in `data`
   * so the Flutter app can render the correct locale when foregrounded.
   */
  async sendToTokens(
    tokens: string[],
    titleI18n: LocalizedText,
    bodyI18n: LocalizedText,
    data: Record<string, string> = {},
    lang: 'fr' | 'en' | 'ar' = 'fr',
  ): Promise<void> {
    if (!this.app || tokens.length === 0) return;

    const message: admin.messaging.MulticastMessage = {
      tokens,
      notification: { title: titleI18n[lang], body: bodyI18n[lang] },
      data: {
        titleFr: titleI18n.fr,
        titleEn: titleI18n.en,
        titleAr: titleI18n.ar,
        bodyFr: bodyI18n.fr,
        bodyEn: bodyI18n.en,
        bodyAr: bodyI18n.ar,
        ...data,
      },
      android: { priority: 'high' },
      apns: {
        payload: { aps: { sound: 'default', contentAvailable: true } },
      },
    };

    const response = await this.app.messaging().sendEachForMulticast(message);

    if (response.failureCount > 0) {
      const failed = response.responses
        .map((r, i) => (!r.success ? tokens[i] : null))
        .filter(Boolean);
      this.logger.warn(
        `FCM: ${response.failureCount} failed — tokens: ${failed.join(', ')}`,
      );
    }
  }
}
