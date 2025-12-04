/*
  auth.guard.ts
  Guarda de rota que protege rotas que exigem autenticação.
  - Usa `AuthService` para verificar se o usuário está autenticado.
  - Se não estiver, redireciona para `/login`.
*/
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  
  constructor(
    private authService: AuthService, 
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): boolean {
    const authenticated = this.authService.isAuthenticated();

    if (authenticated) {
      // Se autenticado, permite o acesso à rota
      return true;
    }

    // Se não autenticado, redireciona para a página de login e bloqueia o acesso
    this.router.navigate(['/login']);
    return false;
  }
}
