/*
  main.ts
  Ponto de entrada da aplicação Angular.
  - Inicializa o modo de produção quando `environment.production` está ativo.
  - Faz o bootstrap do `AppModule` usando o runtime do navegador.
*/
import { enableProdMode } from '@angular/core';
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';

import { AppModule } from './app/app.module';
import { environment } from './environments/environment';

// Ativa otimizações do Angular em produção
if (environment.production) {
  enableProdMode();
}

// Inicializa e sobe o módulo raiz da aplicação
platformBrowserDynamic().bootstrapModule(AppModule)
  .catch(err => console.error(err));
