/*
  header.component.ts
  Componente de cabeçalho reutilizável exibido no topo da aplicação.
  - Pode conter título, ações rápidas e informações de contexto da aplicação.
*/
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
