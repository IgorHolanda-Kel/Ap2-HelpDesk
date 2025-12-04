/*
  cliente-delete.component.ts
  Componente para confirmação e exclusão de um cliente.
  - Busca os dados do cliente por ID para exibir antes da exclusão.
  - Exibe mensagens de sucesso/erro via Toastr e redireciona após ação.
*/
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Cliente } from 'src/app/models/cliente';
import { ClienteService } from 'src/app/services/cliente.service';

@Component({
  selector: 'app-cliente-delete',
  templateUrl: './cliente-delete.component.html',
  styleUrls: ['./cliente-delete.component.css']
})
export class ClienteDeleteComponent implements OnInit {

  cliente: Cliente = {
    id: null,
    nome: '',
    cpf: '',
    email: '',
    senha: '', // Não usado, mas mantido para tipagem
    perfis: [],
    dataCriacao: ''
  };

  constructor(
    private service: ClienteService,
    private router: Router,
    private toast: ToastrService,
    private route: ActivatedRoute // Para obter o ID da URL
  ) { }

  ngOnInit(): void {
    // Pega o ID da rota e converte para number (solução do erro anterior)
    const idString = this.route.snapshot.paramMap.get('id');
    if (idString) {
      this.cliente.id = Number(idString);
    }
    
    this.findById();
  }

  /**
   * Busca os dados do cliente para exibir antes da exclusão.
   */
  findById(): void {
    if (this.cliente.id === null) return;
    
    this.service.findById(this.cliente.id).subscribe({
      next: (resposta) => {
        this.cliente = resposta;
      },
      error: (ex) => {
        this.toast.error(ex.error.error || 'Erro ao carregar cliente.', 'Erro');
        this.router.navigate(['nav/clientes']);
      }
    });
  }

  /**
   * Executa a chamada DELETE para remover o cliente.
   */
  delete(): void {
    if (this.cliente.id === null) return;
    
    this.service.delete(this.cliente.id).subscribe({
      next: () => {
        this.toast.success('Cliente excluído com sucesso!', 'Exclusão');
        this.router.navigate(['nav/clientes']);
      },
      error: (ex) => {
        console.error('ERRO RETORNADO PELO BACKEND:', ex);
        this.toast.error(ex.error.error || 'Erro desconhecido ao excluir.', 'Erro na Exclusão');
      }
    });
  }

  /**
   * Converte o array de perfis (ROLE_CLIENTE) para uma string legível (CLIENTE).
   */
  getPerfisFormatado(perfis: string[]): string {
    return perfis
      .map(p => p.replace('ROLE_', ''))
      .join(', ');
  }
  cancelar(): void {
    this.router.navigate(['nav/clientes']);
  }
}