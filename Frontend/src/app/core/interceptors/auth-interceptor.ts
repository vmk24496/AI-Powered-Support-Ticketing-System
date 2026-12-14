import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, switchMap, throwError } from 'rxjs';

import { AuthService } from '@core/auth/services/auth-service';
import { API_BASE_URL, API_URL } from '@core/constants/api-urls.constant';
import { PAGE_URL } from '@core/constants/page-urls.constant';

// 401 on these must NOT trigger a refresh (avoids loops, and wrong password is a normal 401)
const NO_REFRESH_URLS: string[] = [
  API_URL.AUTH.LOGIN,
  API_URL.AUTH.REGISTER,
  API_URL.AUTH.REFRESH,
  API_URL.AUTH.LOGOUT,
];

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  if (!req.url.startsWith(API_BASE_URL)) {
    return next(req);
  }

  const authService = inject(AuthService);
  const router = inject(Router);

  const withAuth = (token: string | null) => {
    return req.clone({
      withCredentials: true, // sends the refresh-token cookie
      setHeaders: token ? { Authorization: `Bearer ${token}` } : {},
    });
  };

  return next(withAuth(authService.getAccessToken())).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status !== 401 || NO_REFRESH_URLS.includes(req.url)) {
        return throwError(() => error);
      }

      return authService.refresh().pipe(
        catchError((refreshError) => {
          authService.clearSession();
          router.navigateByUrl(PAGE_URL.AUTH.LOGIN);
          return throwError(() => refreshError);
        }),
        switchMap((token) => next(withAuth(token))) // retry once with the new token
      );
    }),
  );
};
