# EGRIC Site

Site institucional do EGRIC (Espeleo Grupo Rio Claro), agora em **Angular** (SSR com pré-renderização estática).

## ⚡ Tecnologias

- **[Angular](https://angular.dev/)** 22, componentes standalone, sinais e `@if`/`@for`
- **[Angular SSR](https://angular.dev/guide/ssr)** com pré-renderização de todas as rotas (HTML pronto para buscadores)
- **[Cloudflare Pages](https://pages.cloudflare.com/)** para hospedagem e para a função do formulário (`functions/`)
- **[Yarn](https://yarnpkg.com/)** 4 como gerenciador de pacotes (não usar npm)

## 🚀 Como executar

Pré-requisitos: Node.js 22 (ver `.node-version`) e Yarn 4.

```bash
yarn install
yarn start      # ng serve em http://localhost:4200
yarn build      # build de produção em dist/ (com pré-renderização)
```

`yarn build` e `yarn start` rodam antes `scripts/gerar-ambiente.mjs`, que gera
`src/environments/ambiente.gerado.ts` com a site key do Turnstile (arquivo ignorado pelo git).

> O `ng serve` não executa a função `functions/api/contato.js`. Para testar o formulário de ponta a ponta,
> use `wrangler pages dev` com o build em `dist/`. Esse fluxo ainda não foi testado neste repositório.

## 🗂️ Estrutura

```
src/app/
  app.ts, app.config*.ts, app.routes*.ts   Raiz, rotas, providers (SSR e navegador)
  layout/                                  Cabeçalho fixo e rodapé
  compartilhados/pagina/                   Cabeçalho, seção, texto e chamada das páginas internas
  paginas/home/                            Home (hero, atuação, expedições, diário, contato...)
  paginas/{sobre,espeleologia,cursos,cartilhas,galeria,comissoes}/
  conteudo/                                Textos das páginas e registros do diário
  shared/                                  Regras do contato, caverna procedural, ícones, ilustrações
src/styles/                                CSS global (tokens, fontes e componentes)
functions/api/contato.js                   Cloudflare Pages Function do formulário
```

## 🌐 Deploy (Cloudflare Pages)

```yaml
Build command: yarn build
Build output directory: dist
Node version: 22
```

## ✉️ Formulário de contato

O formulário da home (`src/app/paginas/home/contato`) envia para `POST /api/contato`, a função em `functions/api/contato.js`.
As regras de validação ficam em `src/app/shared/contato.ts` e valem para o navegador e para o servidor.

**Proteções:** só aceita POST/JSON vindo do próprio site (header `Origin`), corpo de no máximo 10 KB,
5 envios por IP por hora, campo *honeypot*, tempo mínimo de preenchimento de 3 s,
[Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) verificado no servidor,
validação e limpeza de todos os campos e e-mail só em texto puro.

### Variáveis (Cloudflare Pages → Settings → Variables and Secrets)

Veja `.env.example`. As variáveis de build (`TURNSTILE_SITE_KEY`) precisam estar no ambiente do processo: o script não lê `.env.local`.

| Variável | Onde | Descrição |
| --- | --- | --- |
| `TURNSTILE_SITE_KEY` (ou `VITE_TURNSTILE_SITE_KEY`, nome antigo) | build | Site key do Turnstile, lida por `scripts/gerar-ambiente.mjs` |
| `TURNSTILE_SECRET_KEY` | secret | Secret key do Turnstile (sem ela, o envio é recusado) |
| `CONTATO_ENVIAR_EMAIL` | variável | `true` para enviar de verdade; qualquer outro valor = modo teste |
| `RESEND_API_KEY` | secret | Chave da API do [Resend](https://resend.com) |
| `CONTATO_EMAIL_REMETENTE` | variável | Remetente num domínio verificado no Resend |
| `CONTATO_EMAIL_DESTINO` | variável | Padrão: `egric.espeleogrupo@gmail.com` |
| `ALLOWED_ORIGINS` | variável | Opcional, origens aceitas separadas por vírgula |

Para o limite por IP valer entre todos os servidores da Cloudflare, crie um namespace KV e vincule-o
ao projeto com o nome **`CONTATO_RATE_LIMIT`** (Settings → Bindings). Sem ele, o limite é por instância.

Para testar num deploy de preview, use as [chaves de teste do Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)
(`1x00000000000000000000AA` / `1x0000000000000000000000000000000AA`).

## 📄 Cartilhas

Os PDFs ficam em `public/cartilhas/` e não entram no git (ver `.gitignore`).
