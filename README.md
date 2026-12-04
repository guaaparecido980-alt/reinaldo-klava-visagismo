# Reinaldo Klava — Visagismo masculino

Site oficial de **Reinaldo Klava**, visagista e barbeiro em Curitiba (atende na Barbearia Clube, Mercês).

Conceito visual: **estudo de proporção**. Linhas de medida em azul de cianotipo sobre papel vegetal frio, tipografia de moda (Bodoni Moda) e texto em Geist. O movimento conta a história do visagismo: o rosto é medido na abertura, os formatos de rosto se transformam com a rolagem e o portfólio mostra cada trabalho em três ângulos.

## Stack

- Next.js 16 (App Router, exportação estática) + React 19 + TypeScript
- Tailwind CSS 4
- GSAP 3.15 (ScrollTrigger, SplitText, DrawSVG) + `@gsap/react`
- Lenis (rolagem suave, desligada com "reduzir movimento")
- Playwright (testes de navegador)
- sharp (otimização das fotos em AVIF/WebP)

Sem Three.js: as ilustrações são SVG gerado em código, leves no celular.

## Rodar localmente

```bash
npm install
npm run dev          # http://localhost:3000
npm run build        # gera out/ (site estático)
npm start            # serve out/ em http://localhost:3000
npm test             # testes Playwright contra o build (rode npm run build antes)
npm run lint
```

## Estrutura

```
src/
  app/            layout (metadados, fontes), página, sitemap, robots, manifest, 404, ícones
  components/     uma seção por arquivo (Abertura, Conceito, FormatosRosto, Atendimentos,
                  Processo, Portfolio, Sobre, BarbeariaClube, Perguntas, Fechamento) e peças
                  de apoio (Cabecalho, Foto, RolagemSuave, Medicao, DadosEstruturados)
  content/
    site.ts       TODOS os textos e dados do site (fonte de cada informação no topo do arquivo)
    imagens.json  gerado por scripts/imagens.mjs
  lib/gsap.ts     registro dos plugins do GSAP
scripts/imagens.mjs   recorte e otimização das fotos (originais ficam fora do repositório)
tests/site.spec.ts    testes de navegador
```

## Editar conteúdo

Tudo em `src/content/site.ts`. Campos `null` ainda não foram confirmados e o componente correspondente não aparece:

- `pessoa.instagram` — Instagram pessoal do Reinaldo
- `pessoa.whatsapp` — WhatsApp pessoal (enquanto `null`, os botões usam o WhatsApp da Barbearia Clube)

## Fotos

As fotos originais não vão para o repositório. Para regenerar:

```bash
ORIGEM="C:/pasta/das/fotos" CLUBE="C:/caminho/barbearia-clube" npm run imagens
```

O script recorta no enquadramento do rosto, corrige a orientação, remove metadados (inclusive localização do celular) e gera AVIF + WebP em várias larguras em `public/img/`.

## SEO

- Title, description, canonical, Open Graph, Twitter Card e imagem de compartilhamento (`public/og-image.jpg`)
- JSON-LD: `Person` (Reinaldo), `BarberShop` (onde atende), `Service` (os dois atendimentos com valor), `FAQPage`, `WebSite` e `ProfilePage`. Sem avaliações: não há avaliações próprias publicadas.
- `sitemap.xml`, `robots.txt`, `manifest.webmanifest`, página 404 própria
- Um único H1, hierarquia H2/H3 por seção, textos alternativos descritivos

## Domínio definitivo

1. Configure a variável `NEXT_PUBLIC_SITE_URL=https://www.seudominio.com.br` na hospedagem (veja `.env.example`).
2. Aponte o domínio para a hospedagem e publique de novo: canonical, sitemap, Open Graph e dados estruturados passam a usar o domínio.
3. Cadastre o domínio no Google Search Console (opcional: `NEXT_PUBLIC_GSC` com o código de verificação) e envie o `sitemap.xml`.

## Medição (opcional)

Com `NEXT_PUBLIC_GA_ID` (Google Analytics 4), aparece um aviso de cookies; o GA só carrega depois do "Aceitar" (LGPD). Cliques em WhatsApp, telefone, agenda e mapa viram eventos (`data-evento`).

## Deploy

O build é estático (`out/`), então roda em Vercel, Netlify ou GitHub Pages. Na Vercel: importar o repositório, framework Next.js, sem configuração extra.
