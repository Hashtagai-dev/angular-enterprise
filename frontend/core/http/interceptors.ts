import { type HttpErrorResponse, type HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

import { RuntimeConfig } from '../config/runtime-config';
import { Toasts } from '../layout/toasts.service';

/** Adds the API base URL and a correlation id. Cookies carry the session (BFF). */
export const authInterceptor: HttpInterceptorFn = (request, next) => {
  if (!request.url.startsWith('/api/')) return next(request);
  const { apiUrl } = inject(RuntimeConfig).value();
  return next(
    request.clone({
      url: apiUrl + request.url.slice(4),
      withCredentials: true,
      setHeaders: { 'X-Request-Id': crypto.randomUUID() },
    }),
  );
};

/** Turns API errors (RFC 9457 problem details) into one behaviour for the whole app. */
export const errorInterceptor: HttpInterceptorFn = (request, next) => {
  const router = inject(Router);
  const toasts = inject(Toasts);

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) void router.navigate(['/login'], { queryParams: { returnUrl: router.url } });
      else if (error.status === 403) toasts.error('You do not have permission to do this.');
      else if (error.status === 0 || error.status >= 500) toasts.error('Something went wrong. Please try again.');
      // 400/404/409/422 are handled by the store that made the call (form errors, not-found pages).
      return throwError(() => error);
    }),
  );
};
