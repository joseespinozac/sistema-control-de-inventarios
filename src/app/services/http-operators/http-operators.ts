import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';
import { HttpErrorResponse } from '@angular/common/http';

export function handleHttpErrors<T>(
    maxRetries: number = 3,
    delayMs: number = 5000
) {
    return (source: Observable<T>): Observable<T> => {
        return source.pipe(
            retry({
                count: maxRetries,
                delay: delayMs,
            }),
            catchError(handleError)
        );
    };
}

function handleError(error: HttpErrorResponse): Observable<never> {
    let errorMessage = 'Something bad happened; please try again later.';
    if (error.error instanceof ErrorEvent) {
        // Client-side error
        errorMessage = `Error: ${error.error.message}`;
    } else {
        // Server-side error
        errorMessage = error.error?.message
            ? `Error: ${error.error.message}`
            : `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    console.error(errorMessage);

    return throwError(() => new Error(errorMessage));
}
