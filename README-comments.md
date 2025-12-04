Resumo das alterações de comentário (pt-BR)

Objetivo:
- Adicionar comentários explicativos em português em todo o projeto para facilitar manutenção e entendimento.

Escopo executado:
- Adicionados cabeçalhos descritivos em arquivos principais: `app.module.ts`, `app-routing.module.ts`, `main.ts`, `api.config.ts`.
- Comentados serviços, interceptors, guards e modelos em `src/app/services`, `src/app/interceptors`, `src/app/auth` e `src/app/models`.
- Comentados componentes (TS/HTML/CSS) em `src/app/components/*` incluindo `tecnico`, `cliente`, `chamado`, `nav`, `header`, `login`, `home`.
- Comentários adicionados também em arquivos de configuração e nível `src/` (`index.html`, `polyfills.ts`, `styles.css`, `environments/*`).

O que falta / recomendações:
- Executar o build localmente: `npx tsc --noEmit` ou `ng build` para validar o projeto completo.
- Revisar comentários de componentes específicos se desejar informações mais detalhadas (ex.: explicar cada método público).

Como reverter:
- Use seu sistema de controle de versão (git) para desfazer commits ou alterações locais.

Gerado automaticamente por um assistente; revise o estilo dos comentários conforme preferência da equipe.
