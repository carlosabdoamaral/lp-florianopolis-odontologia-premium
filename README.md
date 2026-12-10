# Florianópolis Odontologia Premium — landing page (demonstração)

Landing page institucional e comercial para a Florianópolis Odontologia Premium, clínica odontológica em Santa Mônica, Florianópolis/SC, com foco em implantes dentários e Invisalign.

> **Demonstração não oficial**, criada para apresentação à clínica. Não é indexada (`noindex` + `robots.txt`). Fotos do acervo do site institucional da clínica; uso sujeito a autorização.

**Publicação:** https://carlosabdoamaral.github.io/lp-florianopolis-odontologia-premium/

## Stack

- [Astro 7](https://astro.build) + TypeScript estrito, saída estática.
- CSS próprio com tokens (`src/styles/tokens.css`), sem framework de UI.
- Fontes Newsreader e Manrope (SIL OFL), auto-hospedadas e reduzidas ao subset latino.
- Imagens otimizadas no build (`astro:assets`: AVIF/WebP/JPEG responsivos).
- JavaScript mínimo em `src/scripts/` (header, menu, revelação na rolagem, rastreamento).
- Deploy automático no GitHub Pages via Actions a cada push na `main`.

## Rodar localmente

```bash
npm install
npm run dev       # http://localhost:4321/lp-florianopolis-odontologia-premium/
npm run build     # astro check + build em dist/
npm run preview
```

Requer Node 22.23 ou superior.

## Onde editar

| O quê | Arquivo |
|---|---|
| Textos, contatos, horário, FAQ, mensagens do WhatsApp | `src/content/site.ts` |
| Fotos (troca, legenda, origem "acervo"/"ilustrativa") | `src/content/images.ts` + `src/assets/fotos/` |
| Links de WhatsApp, telefone e mapa | `src/lib/links.ts` |
| Dados estruturados (schema.org Dentist) | `src/lib/schema.ts` |
| Cores, tipografia, espaços | `src/styles/tokens.css` |
| Seções | `src/components/sections/` |

Fotos novas: trate com `python scripts/tratar-fotos.py <originais> src/assets/fotos` (correção leve de cor, sem alterar conteúdo) ou substitua o arquivo mantendo o nome.

## Medição de conversão

Todos os CTAs têm `data-track` e `data-location`; `src/scripts/tracking.ts` envia para `dataLayer` (GTM) e `gtag` (GA4). Eventos: `schedule_click_hero`, `schedule_click_section`, `whatsapp_float_click`, `phone_click`, `map_open`.

Nenhum ID está no código. Para ativar, defina as variáveis do repositório `PUBLIC_GTM_ID` ou `PUBLIC_GA4_ID` (o Consent Mode v2 começa em `denied`; a versão oficial precisa de aviso de cookies).

## Antes de publicar como site oficial

1. Autorização de uso das fotos (ou fotos novas) e logotipo em vetor.
2. Inscrição da clínica no CRO-SC e lista de profissionais com especialidades registradas.
3. Credencial Invisalign vigente e habilitação para sedação, se forem citadas.
4. Remover `noindex`, o `robots.txt` de bloqueio e o aviso de demonstração do rodapé.

## Documentação

`docs/01` a `docs/10`: pesquisa, identidade visual, arquitetura, estrutura, plano, decisões, histórico, deploy e entrega.

---

Carlos Amaral | Engenheiro de Software
