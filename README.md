# EGRIC Site

Site institucional do EGRIC (Espeleo Grupo Rio Claro), dedicado à exploração, pesquisa e conservação
do patrimônio espeleológico brasileiro.

## Tecnologias

- **[Next.js](https://nextjs.org/)** 16 com App Router (React Server Components)
- **[React](https://react.dev/)** 19
- **CSS puro** (arquivos `.css` globais, sem Tailwind e sem CSS Modules)
- **[react-icons](https://react-icons.github.io/react-icons/)** para os ícones
- **[react-pdf](https://github.com/wojtekmaj/react-pdf)** para a prévia das cartilhas (só no navegador)
- **npm** como gerenciador de pacotes
- **[Vercel](https://vercel.com/)** para hospedagem e funções serverless

## Como executar

Requisitos: Node.js 20.9+ (o projeto usa Node 22, veja `.node-version`).

```bash
git clone https://github.com/rolisola/egric-site.git
cd egric-site
npm install
cp .env.example .env.local   # opcional em desenvolvimento
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000).

## Scripts

| Comando | O que faz |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento, com a API de contato no mesmo processo |
| `npm run build` | Build de produção (páginas estáticas + funções) |
| `npm run start` | Serve o build de produção localmente |
| `npm run lint` | ESLint com as regras do Next (`core-web-vitals`) |

## Estrutura

```
app/
  layout.jsx          Layout raiz: metadata, header, footer e todo o CSS global
  page.jsx            Início (uma seção por bloco da página)
  aboutus/            /aboutus          (EGRIC)
  espeleologia/       /espeleologia
  cursos/             /cursos
  cartilhas/          /cartilhas        (prévia do PDF carregada só no navegador)
  comissoes/          /comissoes
  galeria/            /galeria          (em construção)
  api/contato/route.js  POST /api/contato (formulário de contato)
  robots.js, sitemap.js
components/           Header, Footer, Contato, UnderConstruction
hooks/                useCompactOnScroll (header que encolhe ao rolar)
lib/                  Regras do formulário (navegador e servidor) e URL pública do site
assets/img/           Logos e imagens importadas pelos componentes
public/               Arquivos estáticos (favicon, manifest, cartilhas em PDF)
```

Cada seção do site fica em `app/<rota>/page.jsx` e exporta o próprio `metadata` (título e descrição).

## Formulário de contato

O card de contato da página inicial (`components/contato`) envia para `POST /api/contato`,
um Route Handler do Next em `app/api/contato/route.js`.
As regras de validação ficam em `lib/contato.js` e valem para o navegador e para o servidor.

**Proteções:** só aceita POST/JSON vindo do próprio site (header `Origin`), corpo de no máximo 10 KB,
5 envios por IP por hora, campo *honeypot*, tempo mínimo de preenchimento de 3 s,
[Cloudflare Turnstile](https://developers.cloudflare.com/turnstile/) verificado no servidor,
validação e limpeza de todos os campos (incluindo caracteres invisíveis e limite de links) e e-mail só em texto puro.

### Testar localmente

`npm run dev` usa as chaves de teste do Turnstile quando nenhuma chave é configurada.
Enquanto `CONTATO_ENVIAR_EMAIL` não for `true`, **nenhum e-mail é enviado**: a mensagem aparece no terminal do `npm run dev`.

### Variáveis de ambiente

Veja `.env.example`. Na Vercel, configure em **Project Settings → Environment Variables**.

| Variável | Onde é lida | Descrição |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | build e servidor | URL pública do site (ex.: `https://seudominio.org.br`), usada em metadata e sitemap |
| `NEXT_PUBLIC_TURNSTILE_SITE_KEY` | navegador (no build) | Site key do Turnstile |
| `TURNSTILE_SECRET_KEY` | servidor | Secret key do Turnstile (sem ela, o envio é recusado em produção) |
| `CONTATO_ENVIAR_EMAIL` | servidor | `true` para enviar de verdade; qualquer outro valor = modo teste |
| `RESEND_API_KEY` | servidor | Chave da API do [Resend](https://resend.com) |
| `CONTATO_EMAIL_REMETENTE` | servidor | Remetente num domínio verificado no Resend |
| `CONTATO_EMAIL_DESTINO` | servidor | Padrão: `egric.espeleogrupo@gmail.com` |
| `ALLOWED_ORIGINS` | servidor | Opcional, origens aceitas separadas por vírgula |

**Limite de envios:** o contador fica na memória de cada instância da função. Na Vercel, instâncias
diferentes têm contadores separados, então o limite é aproximado. Para um limite global, é preciso
um armazenamento compartilhado (ex.: Vercel KV / Upstash Redis).

Para testar num deploy de preview, use as [chaves de teste do Turnstile](https://developers.cloudflare.com/turnstile/troubleshooting/testing/)
(`1x00000000000000000000AA` / `1x0000000000000000000000000000000AA`).

## Cartilhas

Os PDFs das cartilhas ficam em `public/cartilhas/` e **não são versionados** (ignorados no `.gitignore`).
Para publicar uma cartilha, adicione o PDF nessa pasta e troque `disponivel` para `true` em `app/cartilhas/page.jsx`.

## Deploy na Vercel

1. Importe o repositório na Vercel (Framework Preset: **Next.js**, comando de build `npm run build`).
2. Preencha as variáveis da tabela acima em Project Settings → Environment Variables.
3. Cada push na branch de produção gera um deploy; outras branches geram previews.

## Estrutura antiga

Até a versão com Next.js, o site era um app Vite + React Router, publicado no Cloudflare Pages com uma
Pages Function em `functions/api/contato.js`. Essa estrutura foi removida; o histórico está no git.
