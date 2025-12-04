/*
    chamado.ts
    Interface que representa um Chamado (ticket/ocorrência).
    - `prioridade` e `status` são strings que representam estados e níveis.
    - `tecnico` e `cliente` armazenam apenas o ID referenciado.
*/
export interface Chamado {
        id: any;
        dataAbertura: string;
        dataFechamento: string;
        prioridade: string; // BAIXA, MEDIA, ALTA
        status: string;     // ABERTO, ANDAMENTO, ENCERRADO
        titulo: string;
        observacoes: string;
        tecnico: number;      // ID do técnico
        cliente: number;      // ID do cliente
        nomeTecnico: string;
        nomeCliente: string;
}