/*
  nav.component.ts
  Componente de navegação principal da aplicação.
  - Gerencia o logout e redirecionamento inicial para a página `nav/home`.
  - Injeta `AuthService` para finalizar sessão e `ToastrService` para feedback ao usuário.
*/
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { AuthService } from 'src/app/services/auth.service'; // NOVO: Importar AuthService

@Component({
  selector: 'app-nav',
  templateUrl: './nav.component.html',
  styleUrls: ['./nav.component.css']
})
export class NavComponent implements OnInit {

  constructor(
    private router: Router,
    private toastr: ToastrService,
    private authService: AuthService // NOVO: Injeção do AuthService
  ) { }

  ngOnInit(): void {
    this.router.navigate(['nav/home']); 
  }

  logout() {
    this.router.navigate(['/login']);
    
    // CORREÇÃO: Chama o método do serviço
    this.authService.logout(); 
    
    this.toastr.info('Sessão encerrada com sucesso!', 'Logout');
  }

}