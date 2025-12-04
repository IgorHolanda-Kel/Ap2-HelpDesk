/*
  credentials.ts
  Interface simples para representação das credenciais de login.
  - Usada ao enviar dados de autenticação para o endpoint de login.
*/
export interface Credenciais {
  email: string;
  senha: string;
}