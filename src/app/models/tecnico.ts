/*
    tecnico.ts
    Interface que representa o modelo de dados de um Técnico no front-end.
    - `id`: identificador único (pode ser number ou string dependendo do backend).
    - `perfis`: roles/autorizações atribuídas ao técnico.
    - `dataCriacao`: timestamp/string indicando quando foi criado.
*/
export interface Tecnico {
        id:         any;
        nome:     string;
        cpf:      string;
        email:    string;
        senha:    string;
        perfis: string[];
        dataCriacao: string;
}