/*
  tecnico.component.ts
  Componente container para as rotas e funcionalidades relacionadas a técnicos.
  - Geralmente funciona como um shell para os subcomponentes (list, create, update, delete).
*/
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tecnico',
  templateUrl: './tecnico.component.html',
  styleUrls: ['./tecnico.component.css']
})
export class TecnicoComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
