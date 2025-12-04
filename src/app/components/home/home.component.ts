/*
  home.component.ts
  Componente de dashboard/home da aplicação exibido após login.
  - Local para mostrar informações resumidas ou atalhos.
*/
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

}
