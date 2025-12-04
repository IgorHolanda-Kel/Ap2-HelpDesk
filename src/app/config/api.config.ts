/*
  api.config.ts
  Configurações centrais da API usadas pela aplicação.
  - `baseUrl`: URL base da API local de desenvolvimento.
  - `testUrl`: exemplo de URL remota (usar conforme ambiente).
  - `endpoints`: rotas relativas para recursos usados pela aplicação.
  - `tokenKey`: chave usada para armazenar token (se aplicável).
  Mantenha estas configurações sincronizadas com o backend.
*/
export const API_CONFIG = {
  baseUrl: 'http://localhost:8080',
  testUrl: 'https://teste-servidor.com/api',
  endpoints: {
    login: '/login',
    clientes: '/clientes',
    chamados: '/chamados'
  },
  tokenKey: 'auth-token'
};