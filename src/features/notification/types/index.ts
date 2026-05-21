import { Notification } from '@shared/types/notification';
import { CursorPaginateResponse } from '@shared/types/pagination';



/* -------------------------------------------------------------------------- */
/*                                   Types                                    */
/* -------------------------------------------------------------------------- */

type NotificationNode = Notification;



/* -------------------------------------------------------------------------- */
/*                                   Api Types                                */
/* -------------------------------------------------------------------------- */

type GetNotificationsApiResponse = CursorPaginateResponse<NotificationNode>;

type GetUnreadCountApiResponse = {
  data: {
    count: number;
  };
};

export type {
  GetNotificationsApiResponse,
  GetUnreadCountApiResponse,
  NotificationNode
};
