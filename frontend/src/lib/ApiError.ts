
/* -------------------------------------------------------------------------- */
/*                                ApiError                                 */
/* -------------------------------------------------------------------------- */
export class ApiError extends Error {
  status: number;
  code: number;

  constructor({
    status,
    code,
    message,
  }: {
    status: number;
    code: number;
    message: string;
  }) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.code = code;
    
  }
}
