import { HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';

export interface ErrorResponse {
  message: string;
  status: number;
}

export class HttpErrorHandler {
  handleError(error: HttpErrorResponse): ReturnType<typeof throwError> {
    const errorResponse: ErrorResponse = {
      message: error.error.message,
      status: error.status,
    };

    console.error('API Error', errorResponse);
    return throwError(() => errorResponse);
  }
}
