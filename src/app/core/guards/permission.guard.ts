import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const permissionGuard: CanActivateFn = (route) => {
  const permission = String(route.data?.['permission'] ?? '');
  const auth = inject(AuthService);
  const router = inject(Router);
  return !permission || auth.canAccess(permission) || router.createUrlTree(['/dashboard']);
};
