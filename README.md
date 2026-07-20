# Infinite Contábil

Site institucional _one-page_ da **Infinite Contábil** — escritório de contabilidade em Palmas–TO (Euripedes Jr, CRC TO 2431). Estética dark luxury editorial: charcoal profundo, dourado da logo, serifada _Fraunces_ para títulos.

Construído a partir do protótipo navegável (`prototipo.html`), que é a fonte da verdade de layout, paleta, tipografia, textos e animações.

## Stack

- **Vite** + **React 18** + **TypeScript** (strict)
- **Tailwind CSS** 3
- Deploy alvo: **Cloudflare Pages** (build estático → `dist`)

## Rodando localmente

```bash
npm install
npm run dev        # servidor de desenvolvimento (http://localhost:5173)
npm run build      # build de produção em /dist
npm run preview    # pré-visualiza o build de produção
npm run typecheck  # checagem de tipos sem emitir
```

## Arquitetura

Todo o conteúdo textual vive tipado em [`src/data/`](src/data/) — os componentes **nunca** hardcodam texto.

```
src/
  data/            Conteúdo tipado (site, contato, hero, numeros, frentes,
                   segmentos, contador, depoimento, metodo, faq, localizacao, cta)
  hooks/           useScrollDirection, useReveal, useCounters, useParallax,
                   usePrefersReducedMotion
  lib/             scroll.ts (rolagem suave até âncoras)
  components/
    ui/            Logo, Diamond, SectionEyebrow, SectionCorner,
                   InfinityMark, GoldButton
    layout/        Navbar, MobileMenu (portal), Footer
    sections/      Hero, Numeros, Marquee, Frentes (+ FrentePanel),
                   ParaQuem, Depoimento, Contador, Metodo,
                   FAQ (+ FaqItem), Localizacao, CtaFinal
  App.tsx          Registra os efeitos de scroll e monta as seções
  main.tsx         Entrada React
  index.css        Base, keyframes, utilitários de hover e regras responsivas
public/            favicon.svg, apple-touch-icon.svg, og-image.jpg, og-image.svg
```

### Ponto único de contato

O número do WhatsApp e demais canais ficam centralizados em [`src/data/contato.ts`](src/data/contato.ts) (`https://wa.me/556399661444`).

### Acessibilidade e movimento

Reveals, contadores, parallax e o marquee respeitam `prefers-reduced-motion` (desativados quando o usuário pede movimento reduzido). Navegação com âncoras e rolagem suave; FAQ é um accordion acessível (`button` + `aria-expanded`).

## Geração do OG image

O `public/og-image.jpg` (1200×630) já está versionado. Para regenerá-lo a partir de `public/og-image.svg`:

```bash
npm i -D sharp
npm run gen:og
```

## Deploy no Cloudflare Pages

### Via dashboard (Git)

1. Faça push do repositório para o GitHub/GitLab.
2. No painel do Cloudflare: **Workers & Pages → Create → Pages → Connect to Git** e selecione o repositório.
3. Configure o build:
   - **Framework preset:** `Vite`
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variables:** `NODE_VERSION = 20` (ou 18+)
4. **Save and Deploy.** Cada push na branch de produção gera um novo deploy.

### Via Wrangler (CLI)

```bash
npm install -g wrangler
npm run build
wrangler pages deploy dist --project-name infinite-contabil
```

## Pendências após o deploy

- **URL de produção** configurada como `https://infinite-contabil.pages.dev` em [`index.html`](index.html) (canonical, `og:url`, `og:image`, `twitter:image`). Ao migrar para o domínio definitivo (ex.: `infinitecontabil.com.br`), atualizar esses quatro pontos.
- **Validar com o cliente** os números da seção _Em números_, o endereço completo e o horário de atendimento (marcados com `// PLACEHOLDER`/`// TODO` em `src/data/`).
- Substituir o **retrato do contador** e o **depoimento** ilustrativos pelos oficiais.

> As 2 vulnerabilidades reportadas por `npm audit` referem-se ao servidor de desenvolvimento do Vite/esbuild e **não afetam** a saída estática publicada.

---

Site por [Gustavo Dev](https://gustavodev.dev).
