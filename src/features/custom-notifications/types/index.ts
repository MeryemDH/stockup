import { localizedText } from '@shared/types/translation';
import { PaginateResponse } from '@shared/types/pagination';
import { CustomNotificationStatus } from '@shared/types/enum';

/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type CustomNotificationNode = {
  id: string;
  titleI18n: localizedText;
  bodyI18n: localizedText;
  imageUrl: string | null;
  scheduledAt: string;
  status: CustomNotificationStatus;
  sentAt: string | null;
  pushRecipientCount: number | null;
  createdById: string;
  createdAt: string;
  updatedAt: string;
};
type CustomNotificationsStats = {
  total: number;
  scheduled: number;
  sent: number;
  failed: number;
};


/* -------------------------------------------------------------------------- */
/*                                 Api Types                                  */
/* -------------------------------------------------------------------------- */

type ApiGetCustomNotifications = PaginateResponse<CustomNotificationNode>;

type ApiCreateCustomNotification = {
  data: {
    id: string;
    titleKeyId: string;
    bodyKeyId: string;
    imageUrl: string | null;
    status: CustomNotificationStatus;
    createdById: string;
    createdAt: string;
    updatedAt: string;
  };
};

type ApiUpdateCustomNotification = ApiCreateCustomNotification;
type ApiDeleteCustomNotification = {
  data: {
    deletedCount: number;
  };
};

type CustomNotificationsStatsResponse = { data: CustomNotificationsStats };


export type {
  CustomNotificationNode,
  ApiGetCustomNotifications,
  ApiCreateCustomNotification,
  ApiUpdateCustomNotification,
  ApiDeleteCustomNotification,
  CustomNotificationsStatsResponse
};
