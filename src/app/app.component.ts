/*
  app.component.ts
  Componente raiz da aplicação (bootstrap pelo AppModule).
  - Apenas declara o seletor `app-root` usado em `index.html`.
*/
import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'helpdeskprojectfrontend';
}
