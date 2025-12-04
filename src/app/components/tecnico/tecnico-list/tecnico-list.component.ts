/*
  tecnico-list.component.ts
  Componente responsável por exibir a listagem de técnicos em uma tabela.
  - Utiliza `MatTableDataSource` com paginação e ordenação.
  - Fornece filtros e navegação para criação/edição/exclusão de técnicos.
*/
import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { Tecnico } from 'src/app/models/tecnico';
import { TecnicoService } from 'src/app/services/tecnico.service';
import { ToastrService } from 'ngx-toastr';
import { MatTableDataSource } from '@angular/material/table'; 
import { MatPaginator } from '@angular/material/paginator';   
import { MatSort } from '@angular/material/sort';             

@Component({
  selector: 'app-tecnico-list', 
  templateUrl: './tecnico-list.component.html', 
  styleUrls: ['./tecnico-list.component.css'] 
})
export class TecnicoListComponent implements OnInit { 

  listagemTecnicos = new MatTableDataSource<Tecnico>([]);
  

  displayedColumns: string[] = ['id', 'nome', 'cpf', 'email', 'dataCriacao', 'acoes'];


  @ViewChild(MatPaginator) paginator!: MatPaginator;
  

  @ViewChild(MatSort) sort!: MatSort;


  constructor(
    private router: Router,
    private service: TecnicoService,
    private toast: ToastrService 
  ) { }

  ngOnInit(): void {
    this.findAll();
  }

  findAll() {
    this.service.findAll().subscribe(response => {
      this.listagemTecnicos = new MatTableDataSource(response);
      this.listagemTecnicos.paginator = this.paginator;
      this.listagemTecnicos.sort = this.sort;
    }, ex => {
      this.toast.error(ex.error.error);
    });
  }


  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.listagemTecnicos.filter = filterValue.trim().toLowerCase();

    if (this.listagemTecnicos.paginator) {
      this.listagemTecnicos.paginator.firstPage();
    }
  }

  navigateToCreate() {
    this.router.navigate(['nav/tecnico/create']);
  }
}