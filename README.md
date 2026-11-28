# ELO

Sistema web de apoio a famílias e cuidadores de pessoas com Alzheimer.

O Elo é um MVP de apoio: oferece orientações gerais e facilita o acompanhamento cotidiano. Não diagnostica, não prescreve tratamentos e não substitui profissionais de saúde.

## Etapa atual

Etapa 02 — Identidade visual e estrutura da plataforma. A paleta oficial foi aplicada, o wordmark tipográfico foi implementado e a área do cuidador possui layout, navegação e dashboard inicial com estados vazios.

Não há autenticação, cadastro, Supabase, banco de dados, check-in funcional, recomendações, histórico, conteúdos clínicos ou formulários ativos.

## Stack

- React 19
- TypeScript 7
- Vite 8
- Tailwind CSS 4 (integrado ao Vite por `@tailwindcss/vite`)
- React Router 7 (apenas para a navegação entre as páginas estruturais)
- Supabase e Vercel: previstos para etapas futuras

## Identidade visual

| Função | Cor |
| --- | --- |
| Verde principal | `#142D27` |
| Creme | `#F6F1E7` |
| Dourado suave | `#D8BC83` |
| Verde secundário | `#8BA795` |

As cores ficam definidas como tokens Tailwind em `src/styles/global.css`. O dourado é usado com parcimônia em destaques e foco de teclado; o verde secundário aparece em fundos muito suaves de estados vazios.

## Requisitos

- Node.js 20.19 ou superior (recomendado: Node.js 22 LTS ou superior)
- npm 11 (ou versão compatível incluída no Node.js)

## Execução

```bash
npm install
npm run dev
```

O Vite exibe o endereço local de acesso no terminal (por padrão, `http://localhost:5173`).

## Scripts

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento |
| `npm run build` | Executa a checagem de tipos e gera o build de produção em `dist/` |
| `npm run preview` | Serve localmente o build gerado |
| `npm run typecheck` | Executa apenas a checagem de tipos |

## Rotas

| Rota | Finalidade |
| --- | --- |
| `/` | Dashboard inicial do cuidador |
| `/pessoa-acompanhada` | Espaço reservado à pessoa acompanhada |
| `/check-in` | Espaço reservado ao check-in |
| `/orientacoes` | Espaço reservado às orientações |

Rotas desconhecidas redirecionam para o início.

## Estrutura

```text
src/
├── components/
│   ├── layout/       # AppLayout, Header e Navigation
│   ├── ui/           # Card, PageHeader, EmptyState e ButtonLink
│   └── Logo.tsx      # Wordmark tipográfico "elo"
├── features/         # Módulos funcionais futuros
├── hooks/            # Hooks compartilhados futuros
├── lib/
│   └── supabase/     # Reservado para a integração futura
├── pages/            # Páginas da aplicação
├── routes/           # Definição das rotas (AppRoutes)
├── styles/           # CSS global e tokens do Tailwind
└── types/            # Tipos compartilhados futuros
```

A pasta `src/lib/supabase/` existe apenas como reserva organizacional. Nenhuma configuração, cliente ou credencial foi criada.

## Decisões técnicas

- O wordmark é somente o texto "elo", sem símbolo ou ícone, com tracking negativo leve para boa leitura em tamanhos pequenos.
- O React Router foi adicionado porque existem quatro rotas reais; nenhuma biblioteca de UI, estado, formulários ou lint foi instalada.
- Os botões da interface são links estilizados (`ButtonLink`), já que nenhuma ação funcional foi autorizada nesta etapa.
- O cabeçalho é fixo no topo; no mobile a navegação ocupa uma faixa própria com alvos de toque de pelo menos 44 px.
- Os estados vazios explicam o que virá, sem exibir dados de pessoas, indicadores clínicos ou recomendações.
- `npm run build` inclui a checagem de tipos para impedir builds com erros de TypeScript.

## Próximas etapas

Aguardando aprovação para iniciar qualquer novo módulo.
