/*
  chamado.component.ts
  Componente container para recursos de chamado.
  - Serve como shell para carregar via rotas os subcomponentes relacionados a chamados.
*/
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-chamado',
  templateUrl: './chamado.component.html',
  styleUrls: ['./chamado.component.css']
})
export class ChamadoComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
