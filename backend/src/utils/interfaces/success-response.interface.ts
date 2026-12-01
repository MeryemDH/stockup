/* ------------------------------------------------------------------------ */
/*                     API Success Response interface                       */
/* ------------------------------------------------------------------------ */

interface ApiSuccessResponse<T> {
  success: boolean;
  statusCode: number;
  message: string;
  data: T;
  timestamp: string;
}

export type { ApiSuccessResponse };
