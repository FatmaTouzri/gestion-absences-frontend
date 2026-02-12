import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const allowed = route.data['roles'] as string[] | undefined;
    const role = this.auth.currentUser?.role;

    if (!this.auth.isLoggedIn()) {
      this.router.navigateByUrl('/login');
      return false;
    }

    if (!allowed || (role && allowed.includes(role))) return true;

    // si rôle non autorisé → redirection simple
    if (role === 'ETUDIANT') this.router.navigateByUrl('/etudiant');
    else if (role === 'PROFESSEUR') this.router.navigateByUrl('/professeur');
    else this.router.navigateByUrl('/login');

    return false;
  }
}
