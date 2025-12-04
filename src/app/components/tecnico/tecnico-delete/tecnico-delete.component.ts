/*
  tecnico-delete.component.ts
  Componente para confirmação e exclusão de um técnico.
  - Busca os dados do técnico para exibição antes de confirmar a remoção.
*/
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { Tecnico } from 'src/app/models/tecnico';
import { TecnicoService } from 'src/app/services/tecnico.service';

@Component({
  selector: 'app-tecnico-delete',
  templateUrl: './tecnico-delete.component.html',
  styleUrls: ['./tecnico-delete.component.css']
})
export class TecnicoDeleteComponent implements OnInit {

  // Objeto para exibir os dados do técnico a ser deletado
  tecnico: Tecnico = {
    id: undefined,
    nome: '',
    cpf: '',
    email: '',
    senha: '', // Não será exibida
    perfis: [],
    dataCriacao: ''
  }

  constructor(
    private service: TecnicoService,
    private toast: ToastrService,
    private router: Router,
    private route: ActivatedRoute // Para obter o ID da URL
  ) { }

  ngOnInit(): void {
    // 1. Obtém o ID da URL
    this.tecnico.id = this.route.snapshot.params['id'];
    
    // 2. Busca o técnico pelo ID para exibição (confirmação)
    this.findById();
  }

  findById(): void {
    if (this.tecnico.id !== undefined) {
        this.service.findById(this.tecnico.id).subscribe(
            (response) => {
                this.tecnico = response;
                // Formata os perfis para exibição
                this.tecnico.perfis = response.perfis; 
            },
            (ex) => {
                this.toast.error(ex.error.error, 'Erro ao buscar Técnico');
                this.router.navigate(['nav/tecnicos']);
            }
        );
    }
  }

  // Método de exclusão
  delete() {
    if (this.tecnico.id !== undefined) {
      this.service.delete(this.tecnico.id).subscribe(
        () => {
          this.toast.success('Técnico deletado com sucesso!', 'Exclusão');
          this.router.navigate(['nav/tecnicos']);
        },
        (ex) => {
          this.toast.error(ex.error.error, 'Erro na Exclusão');
        }
      );
    }
  }
  cancelar(): void {
    this.router.navigate(['nav/tecnicos']);
  }

}