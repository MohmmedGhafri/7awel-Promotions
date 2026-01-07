import { ErrorCode } from '../error-codes.enum';

export class ApiResponse<T> {
  statusCode: number;
  message?: string;
  data?: T;
  errorCode?: ErrorCode;
  traceId: string;
}
