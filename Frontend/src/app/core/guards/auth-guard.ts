import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

import { Role } from '@core/models/auth.model';
import { PAGE_URL } from '@core/constants/page-urls.constant';
import { AuthService } from '@core/auth/services/auth-service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isAuthenticated() ? true : router.createUrlTree([PAGE_URL.AUTH.LOGIN]);
};

/** Logged-in users shouldn't see login/register */
export const guestGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isAuthenticated() ? router.createUrlTree([PAGE_URL.HOME.DASHBOARD]) : true;
};

export const roleGuard = (...allowed: Role[]): CanActivateFn => () => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const role = authService.role();

  return role && allowed.includes(role) ? true : router.createUrlTree([PAGE_URL.ERRORS.UNAUTHORIZED]);
};
