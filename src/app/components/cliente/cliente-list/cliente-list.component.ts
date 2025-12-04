/*
  cliente-list.component.ts
  Componente que exibe a listagem de clientes em tabela.
  - Usa `MatTableDataSource` com paginação e filtro.
  - Fornece método para formatar os perfis e carregar dados via `ClienteService`.
*/
import { Component, OnInit, ViewChild } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource } from '@angular/material/table';
import { Cliente } from 'src/app/models/cliente';
import { ClienteService } from 'src/app/services/cliente.service';
import { ToastrService } from 'ngx-toastr';


@Component({
  selector: 'app-cliente-list',
  templateUrl: './cliente-list.component.html',
  styleUrls: ['./cliente-list.component.css']
})
export class ClienteListComponent implements OnInit {

  displayedColumns: string[] = ['id', 'nome', 'cpf', 'email', 'dataCriacao', 'perfis', 'acoes'];
  dataSource = new MatTableDataSource<Cliente>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(
    private clienteService: ClienteService,
    private toast: ToastrService
  ) { }

  ngOnInit(): void {
    this.findAll();
  }
  findAll(): void {
    this.clienteService.findAll().subscribe({
      next: (resposta) => {
        this.dataSource = new MatTableDataSource<Cliente>(resposta);
        this.dataSource.paginator = this.paginator;
      },
      error: (ex) => {
        this.toast.error('Erro ao carregar a lista de clientes.', 'Erro');
        console.error(ex);
      }
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }


  getPerfisFormatado(perfis: string[]): string {
    return perfis
      .map(p => p.replace('ROLE_', '')) 
      .join(', '); 
  }
}