/*
  auth.interceptor.ts
  Interceptor HTTP responsável por anexar o token JWT nas requisições de saída.
  - Procura o token no `localStorage` e adiciona o cabeçalho `Authorization` quando presente.
  - Deve ser registrado como provider para ser aplicado globalmente nas requisições.
*/
import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HTTP_INTERCEPTORS
} from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor() {}

  // Este método intercepta todas as requisições HTTP de saída
  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    
    // 1. Tenta recuperar o token de autenticação (assumindo que está no localStorage)
    let token = localStorage.getItem('token');

    // 2. Se o token existir, clona a requisição e adiciona o cabeçalho 'Authorization'
    if (token) {
      // O token JWT deve ser enviado no formato 'Bearer <token>'
      const authRequest = request.clone({
        headers: request.headers.set('Authorization', `Bearer ${token}`)
      });
      // Passa a requisição modificada para o próximo handler
      return next.handle(authRequest);
    } 
    
    // 3. Se o token não existir, passa a requisição original sem modificação
    return next.handle(request);
  }
}

// Configuração necessária para fornecer o interceptor
export const AuthInterceptorProvider = {
    provide: HTTP_INTERCEPTORS,
    useClass: AuthInterceptor,
    multi: true, // Garante que outros interceptors possam ser adicionados
};