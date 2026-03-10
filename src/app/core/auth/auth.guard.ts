import { inject } from '@angular/core';
import { Router, CanActivateFn, ActivatedRouteSnapshot } from '@angular/router';
import { AuthService } from './auth.service';
import { UserRole } from './user.model';

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    // Check for role requirement
    const requiredRole = route.data['role'] as UserRole;
    
    if (requiredRole && !authService.hasRole(requiredRole)) {
      // Authenticated but wrong role -> Redirect home or forbidden
      router.navigate(['/']);
      return false;
    }
    
    return true;
  }

  // Not authenticated -> Redirect to login
  router.navigate(['/login']);
  return false;
};
