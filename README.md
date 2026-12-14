# EGRIC — site institucional

Site do Espeleo Grupo Rio Claro (EGRIC), agora em **Next.js** (App Router) com React 19.

## Stack

- Next.js 16 (App Router), React 19, CSS puro (sem framework de CSS)
- Yarn 4 (`packageManager` no `package.json`)
- Formulário de contato em `app/api/contato/route.js`, protegido por Cloudflare Turnstile
- Hospedagem: Cloudflare Workers via [vinext](https://github.com/cloudflare/vinext) (`vite.config.ts`, `cloudflare.config.ts`). O código também roda na Vercel, mas o deploy de produção é na Cloudflare.

## Estrutura

```
app/                 rotas (App Router): layout, home, uma pasta por página, api/contato, sitemap, robots
views/               componentes de página (conteúdo das rotas)
components/          componentes reutilizáveis (header, footer, contato, seções da home...)
content/             textos das páginas internos (paginas.js) e diário de campo (diario.js)
hooks/ shared/       hooks e utilitários de ilustração
lib/                 regras do formulário de contato (compartilhadas entre navegador e servidor) e URL do site
styles/              tokens de cor/tipografia e estilos globais
assets/ public/      imagens, fontes, favicon, manifest
```

## Rodar localmente

```bash
yarn install
yarn dev        # http://localhost:3000
yarn build      # build de produção
yarn start      # serve o build
yarn lint
```

No container/CI sem corepack, o Yarn 4 pode ser chamado com
`npx -y -p @yarnpkg/cli-dist@4.19.0 yarn <comando>`.

## Variáveis de ambiente

Veja `.env.example`. Principais:

- `NEXT_PUBLIC_SITE_URL`: URL pública (metadata, sitemap, robots).
- `NEXT_PUBLIC_TURNSTILE_SITE_KEY` e `TURNSTILE_SECRET_KEY`: Turnstile.
- `CONTATO_ENVIAR_EMAIL`: `true` para enviar e-mails de verdade (padrão: modo teste, nada é enviado).
- `RESEND_API_KEY`, `CONTATO_EMAIL_REMETENTE`, `CONTATO_EMAIL_DESTINO`: envio via Resend.

**Chaves de teste do Turnstile:** só são usadas com `NODE_ENV=development` (`yarn dev`). Em qualquer outro ambiente, sem `TURNSTILE_SECRET_KEY` o envio do formulário é recusado.

## Formulário de contato

Camadas, na ordem: origem permitida, tamanho do corpo, limite de envios por IP (memória da instância), honeypot, tempo mínimo de preenchimento, Turnstile verificado no servidor e validação de todos os campos. O IP vem de `cf-connecting-ip` quando disponível. A limitação por IP em memória não é compartilhada entre instâncias do Worker.

## Cartilhas

Os PDFs em `public/cartilhas/` ficam fora do git (ver `.gitignore`).
