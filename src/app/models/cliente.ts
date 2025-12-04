/*
    cliente.ts
    Interface que representa o modelo de dados de um Cliente no front-end.
    Campos principais:
    - `id`: identificador (pode ser null antes de persistir).
    - `perfis`: papéis atribuídos ao cliente (ex.: 'ROLE_CLIENTE').
*/
export interface Cliente {
        id: number | null;
        nome: string;
        cpf: string;
        email: string;
        senha: string;
        perfis: string[]; // Array de strings (ex: ['ROLE_CLIENTE'])
        dataCriacao: string; 
}