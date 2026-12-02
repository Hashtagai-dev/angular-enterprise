import { inject } from '@angular/core';
import { type CanActivateFn, type CanMatchFn, Router } from '@angular/router';

import { AuthService } from './auth.service';

/** UX only: the API is still the authority on every request. */
export const authGuard: CanActivateFn = (_route, state) => {
  const auth = inject(AuthService);
  return auth.isLoggedIn() ? true : inject(Router).createUrlTree(['/login'], { queryParams: { returnUrl: state.url } });
};

export const permissionGuard =
  (permission: string): CanMatchFn =>
  () =>
    inject(AuthService).can(permission) || inject(Router).createUrlTree(['/forbidden']);
