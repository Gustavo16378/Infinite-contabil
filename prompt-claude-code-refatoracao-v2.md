# Tarefa: Refatorar o site da Infinite Contábil para o protótipo v2 aprovado

## Contexto

O projeto React existente (Vite + TypeScript + Tailwind, um one-page dark luxury) implementa a **v1** do site. O cliente aprovou uma **v2** com mudanças significativas de direção de arte, seções novas e uma página de artigo. Esta tarefa é uma **refatoração dirigida**: aproveitar tudo que já está correto e alinhar o projeto ao novo protótipo.

Na raiz do projeto estão dois exports do Claude Design que são a **fonte da verdade visual**:
- `index.html` — a home v2 completa
- `artigo-mei-ou-me.html` — a página de artigo

⚠️ Estes exports são **bundles**: o HTML real está embutido dentro do JavaScript como strings escapadas (há também um trecho em base64). Antes de qualquer refatoração, **extraia o conteúdo**: escreva um script rápido (Node) que localize e decodifique o HTML interno de cada bundle e salve como `prototipo-v2-home.html` e `prototipo-v2-artigo.html` legíveis. Use esses arquivos extraídos como referência de markup, conteúdo, classes e estilos. Se algum trecho não for extraível, os deltas listados abaixo cobrem todas as mudanças.

## Antes de refatorar — DESCUBRA

1. Mapeie os componentes/seções atuais e a ordem de renderização.
2. Extraia os protótipos (acima) e compare seção a seção com o que existe.
3. Liste para mim o plano de refatoração (o que muda, o que permanece, o que é novo) ANTES de começar a alterar código.

## O QUE É INTOCÁVEL (já está correto na v1 — não regredir)

- **O kit de navbar completo**: hook `useScrollDirection` (esconde ao descer, reaparece ao subir), transições APENAS em `transform, background-color, backdrop-filter, border-color` (NUNCA `transition-all`), `border-b` sempre presente no DOM, menu mobile via `ReactDOM.createPortal` em `document.body` com z-index 9998/9999 e estilos inline, scroll lock iOS via `position: fixed + top: -${scrollY}px` (NUNCA `overflow: hidden`), âncoras com salto instantâneo (sem smooth scroll).
- Scrollbar customizada (3px, dourada sobre charcoal).
- Conteúdo 100% em arquivos `/src/data` — nada hardcoded em componente.
- OG tags + Twitter Card + canonical + og-image 1200x630 no `index.html` (atualizar textos se necessário, manter estrutura e TODOs de URL).
- Filtro dark do Google Maps na Localização — mas ATUALIZAR a receita para: `filter: invert(0.88) grayscale(0.25) contrast(0.82) brightness(1.15) sepia(0.18)` (mapa quente, não cinza morto), com moldura de 1px dourada opacidade 0.3.

## DELTAS v1 → v2 (checklist completo)

### Tokens e direção de arte
1. Novo token de cor: **caramelo `#C99753`** (segunda cor de apoio) — usado em: botão do hero, tab ativa de Obrigações, aspas de depoimentos, categorias de artigos, losangos do marquee, hovers secundários. Sempre em micro-doses.
2. Fotografias: tratamento **duotone quente** (sombras charcoal, altas luzes âmbar) via overlay/filter — substituir qualquer dessaturação fria ou P&B.
3. Toda seção escura recebe um elemento quente (gradiente âmbar sutil, textura dourada de baixa opacidade) — conferir no protótipo extraído.

### Hero
4. Imagem de fundo: `https://images.unsplash.com/photo-1450101499163-c8848c66ca85?q=80&w=1920&auto=format&fit=crop` — SEM blur (máx 1–2px se necessário). Legibilidade vem do overlay em gradiente (charcoal 0.75 esquerda → 0.45 direita) + brilho âmbar sutil no canto superior direito.
5. Botão CTA em caramelo.

### Estrutura de seções (ordem e fundos)
6. **REMOVER a seção "Em Números" standalone.** Os 4 contadores (15+ anos, 120+ empresas, 4 frentes, 200+ processos periciados) migram para a seção O Contador como grid 2×2 discreto sob a bio (serifada dourada média + label caps pequeno). Manter animação de contagem no viewport.
7. Sequência de fundos obrigatória: Hero (escuro) → Marquee (escuro) → Frentes (escuro c/ imagens) → Para Quem (creme) → **Obrigações (ESCURO)** → Depoimentos (**CREME**) → O Contador (escuro) → Método (creme) → **Alcance (escuro — seção NOVA)** → Artigos (creme) → FAQ (escuro) → Localização (escuro) → CTA (escuro) → Footer (escuro).

### Quatro Frentes
8. Cada painel ganha lista de 3 entregas com losango dourado como marcador (conteúdo no protótipo/dados abaixo), entre o parágrafo e o micro-CTA.
9. Imagem da Perícia: `https://images.unsplash.com/photo-1589829545856-d10d557cf95f?q=80&w=1600&auto=format&fit=crop` (estátua da Justiça). Regra: nenhuma imagem se repete no site.

### Datas e Obrigações (redesenho completo)
10. Seção agora ESCURA. Cada obrigação é um bloco editorial de agenda: dia em serifada gigante dourada + nome/competência ao lado + público em caps pequeno com losango. Filetes horizontais finos entre blocos. Nada alinhado à direita com vão vazio. Tabs de regime (MEI · Simples · Presumido) com tab ativa em borda caramelo. Dados em `/src/data/obrigacoes.ts` com estrutura `{ regime, dia, obrigacao, competencia, publico }`.

### Seção NOVA: Alcance (mapa do Tocantins)
11. Inserir entre Método e Artigos, conforme protótipo. Texto 40% esquerda (eyebrow "ATENDIMENTO EM TODO O TOCANTINS", título "De Palmas para todo o *Tocantins*.", parágrafo, CTA ghost) + mapa 60% direita.
12. O mapa é um SVG com o contorno OFICIAL do estado: o arquivo `mapa-tocantins.svg` estará na raiz do projeto — transformar em componente React `<MapaTocantins />` estático (inline, não fetch). NÃO alterar o path nem as coordenadas das cidades. Adicionar: pulso no losango de Palmas (escala 1→1.6 fade, loop 2.5s) e dash-offset lento nas linhas. Cores mapeadas aos tokens. `role="img"` + aria-label. Tudo desativado sob `prefers-reduced-motion`.
13. Âncora "Alcance" na navbar (desktop e mobile).

### Artigos
14. Seção da home SEM o link "Ver todos os artigos". 3 cards conforme protótipo, categoria em caramelo, imagens com duotone quente.

### Página de artigo (NOVA — exige roteamento)
15. Adicionar `react-router-dom`. Rotas: `/` (home) e `/artigos/:slug`. Estrutura de dados em `/src/data/artigos.ts`: `{ slug, categoria, titulo, data, tempoLeitura, blocos }` onde `blocos` é um array tipado de conteúdo (paragrafo | subtitulo | citacao | lista | destaque) — preparado para os próximos artigos entrarem só com dados.
16. Layout conforme `prototipo-v2-artigo.html`: topo escuro (breadcrumb "← Voltar ao site" acima do eyebrow, título serifado, meta), corpo creme com coluna de leitura ~680px, capitular dourada no primeiro parágrafo, blockquote com filete dourado, box "Na prática", fechamento escuro com CTA WhatsApp + "Continue lendo" (2 cards) + footer.
17. Navegação da página de artigo: logo e todos os links da navbar levam para `/#ancora` correspondente na home. Breadcrumb leva para `/`.
18. Popular o artigo "MEI ou ME: quando migrar?" com o texto exato do protótipo. Criar os outros 2 artigos ("Equiparação hospitalar...", "ITR 2026...") com `blocos` placeholder mínimos (título + 1 parágrafo "em breve") — cards da home linkam para os 3.
19. SEO da rota de artigo: `<title>` e meta description dinâmicos por artigo (pode ser via efeito simples, sem lib extra).

### Localização
20. Seção em fundo único escuro (sem faixa creme atravessando), título "Palmas, *Tocantins*." off-white/dourado, grid mapa 55% / infos 45% sem sobreposição, filtro novo do item acima.

## QUALIDADE (critérios de aceite)

- `npm run build` passando, zero warnings no console.
- Mobile-first impecável em 390px — TODAS as seções, incluindo o mapa (abaixo do texto, ~85% largura) e a página de artigo.
- `prefers-reduced-motion` respeitado em todas as animações novas.
- Lighthouse alvo 90+ nas quatro categorias.
- Imagens `loading="lazy"` (exceto hero), `object-cover`, dimensões definidas.
- Ao final: resumo do que mudou (arquivos criados/alterados/removidos) + instrução de deploy Cloudflare Pages atualizada no README (a rota `/artigos/:slug` precisa de fallback SPA — `_redirects` com `/* /index.html 200`).
