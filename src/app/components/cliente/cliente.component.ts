/*
  cliente.component.ts
  Componente container para rotas e funcionalidades relacionadas a clientes.
  - Serve como shell para os subcomponentes (list, create, update, delete).
*/
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-cliente',
  templateUrl: './cliente.component.html',
  styleUrls: ['./cliente.component.css']
})
export class ClienteComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
