# 04 — Arquitetura técnica

Status: **proposta, aguardando aprovação.**

## 1. Decisão

**Recomendação: Astro 7 + TypeScript, saída 100% estática, publicada no GitHub Pages via Actions.**

A skill prevê duas opções (A: Vue; B: HTML/CSS/JS). O briefing deste projeto pede explicitamente componentização, TypeScript, SEO técnico e Core Web Vitals. Comparação:

| Critério | A — Vue 3 + vite-ssg | B — HTML/CSS/JS puro | **Astro + TS (recomendado)** |
|---|---|---|---|
| Componentização | sim | não (um HTML grande, como no projeto Chubaci) | sim (`.astro`) |
| TypeScript | sim | só com bundler extra | nativo, com checagem no build |
| JS enviado ao navegador | runtime Vue (~35–50 KB gz) para uma página estática | só o necessário | **zero por padrão**; só os scripts que escrevermos (~3 KB) |
| SEO | pré-renderizado | estático | estático |
| Otimização de imagens | manual | manual (script) | integrada (`astro:assets` + sharp: AVIF/WebP, `srcset`, dimensões) |
| Manutenção | boa | ruim para conteúdo espalhado | boa: conteúdo num arquivo TS tipado |
| GitHub Pages | sim | sim | sim (`base` configurado) |
| Precedente no time | stack-vue-ssg | Chubaci | `template-barbearia` (Astro + TS) |

A página é essencialmente estática, com quatro interações pequenas (header na rolagem, menu mobile, revelação na rolagem, rastreamento de cliques). Vue traria runtime sem necessidade; HTML puro perderia componentes e tipagem. Astro entrega os dois.

Se o usuário preferir seguir estritamente a skill, a alternativa é **A (Vue + vite-ssg)**, com custo maior de JS.

Nada é baseado em `carlosabdoamaral/landing-template` nem copiado de `template-barbearia`: projeto criado do zero.

## 2. Stack

| Item | Escolha |
|---|---|
| Framework | Astro 7 (`output: 'static'`) |
| Linguagem | TypeScript estrito (`astro check` no build) |
| CSS | CSS próprio com custom properties (tokens), um arquivo por componente via `<style>` escopado + `tokens.css` e `base.css` globais. Sem Tailwind, sem biblioteca de UI |
| Fontes | Newsreader e Manrope, WOFF2 auto-hospedadas (subset latino) |
| Imagens | `astro:assets` (`<Picture>`) → AVIF/WebP/JPEG, larguras 480–1600 |
| JS | módulos TS pequenos em `src/scripts/` (header, menu, reveal, tracking) |
| Mapa | iframe do Google Maps com `loading="lazy"` e fachada clicável (carrega o iframe só ao tocar, para não pesar o LCP nem setar cookies de terceiros antes da interação) |
| Deploy | GitHub Actions (`withastro/action` + `actions/deploy-pages`) |
| Node | 22.23+ (Actions: 24) |

Sem testes automatizados (regra da skill). Validação: `astro check` + build + inspeção visual no navegador + Lighthouse.

## 3. Estrutura de pastas

```
lp-florianopolis-odontologia-premium/
├─ .github/workflows/deploy.yml
├─ public/
│  ├─ favicon.svg, favicon-32.png, apple-touch-icon.png
│  ├─ og-image.jpg                      # 1200×630
│  ├─ robots.txt                        # Disallow: / enquanto for demo
│  └─ fonts/*.woff2
├─ src/
│  ├─ assets/
│  │  ├─ logo/logo-horizontal.png       # original da clínica
│  │  └─ fotos/                         # fotos tratadas (troca simples)
│  ├─ content/
│  │  ├─ site.ts                        # TODO o texto, contatos, horários, FAQ (tipado)
│  │  └─ images.ts                      # manifesto: slot → arquivo, alt, origem (acervo | ilustrativa), crédito
│  ├─ components/
│  │  ├─ Header.astro  MobileMenu.astro  Footer.astro  WhatsAppFloat.astro
│  │  ├─ Button.astro  Photo.astro (Picture + legenda/selo de origem)
│  │  └─ sections/ Hero, Implantes, Invisalign, Estrutura, Especialidades,
│  │               Historia, Localizacao, Faq, CtaFinal (.astro)
│  ├─ layouts/Base.astro               # <head>: SEO, OG, JSON-LD, fontes, GTM opcional
│  ├─ lib/
│  │  ├─ links.ts                      # whatsapp(), tel(), mapsRoute() — uma fonte só
│  │  └─ schema.ts                     # JSON-LD Dentist
│  ├─ scripts/ header.ts menu.ts reveal.ts tracking.ts
│  ├─ styles/ tokens.css base.css
│  └─ pages/index.astro
├─ docs/ 01…10
├─ astro.config.mjs  tsconfig.json  package.json
└─ README.md
```

**Troca de imagens:** substituir o arquivo em `src/assets/fotos/` mantendo o nome, ou editar o slot em `images.ts` (inclui o campo `origem`, que controla o selo "imagem ilustrativa").

## 4. Contratos

### 4.1 Conteúdo (`site.ts`)

```ts
export const clinica = {
  nome: 'Florianópolis Odontologia Premium',
  endereco: { rua: 'Rua Neri Cardoso Bitencourt, 328', bairro: 'Santa Mônica',
              cidade: 'Florianópolis', uf: 'SC', cep: '88035-100' },
  telefone: { exibicao: '(48) 3223-4100', e164: '+554832234100' },
  whatsapp: { numero: '5548999984100', mensagem: 'Olá, quero agendar uma avaliação' },
  horario: [{ dias: 'Segunda a sexta-feira', abre: '08:30', fecha: '20:00' }],
  instagram: 'https://www.instagram.com/florianopolisodontologia/',
  responsavelTecnico: { nome: 'Dr. Fernando J. dos Santos', cro: 'CRO-SC 3761' },
  inscricaoClinicaCRO: null, // pendente: preencher quando a clínica informar
} as const;
```

Mensagens de WhatsApp por contexto (mesmo número): hero/geral "Olá, quero agendar uma avaliação"; implantes "Olá, quero agendar uma avaliação para implantes"; Invisalign "Olá, quero conhecer o Invisalign". **Ponto para aprovação:** o briefing fixa só a primeira; as duas variações ajudam a clínica a saber a origem, mas podem ser desligadas.

### 4.2 Eventos de conversão

Todos os CTAs têm `data-track="<evento>"` e `data-location="<seção>"`. `tracking.ts` faz `window.dataLayer.push(...)` (funciona com GTM) e chama `gtag('event', ...)` se existir (GA4 direto). Sem IDs no código: GTM/GA4 só carregam se `PUBLIC_GTM_ID` / `PUBLIC_GA4_ID` estiverem definidos no build.

| Evento | Disparo | Parâmetros |
|---|---|---|
| `schedule_click_hero` | CTA "Agendar avaliação" no hero | `location: 'hero'`, `channel: 'whatsapp'` |
| `schedule_click_section` | CTAs de implantes, Invisalign, CTA final, header, menu | `location: 'implantes' \| 'invisalign' \| 'cta_final' \| 'header' \| 'menu'` |
| `whatsapp_float_click` | botão flutuante | `location: 'float'` |
| `phone_click` | qualquer `tel:` | `location` |
| `map_open` | "Como chegar" (rota no Google Maps) e ativação do mapa | `location: 'localizacao' \| 'footer'`, `action: 'route' \| 'embed'` |

Consentimento (LGPD): com IDs definidos, o GTM carrega com Consent Mode v2 em `denied` por padrão e um aviso simples de cookies libera `analytics_storage`. Na demo, sem IDs, nada de terceiros é carregado e não há banner.

### 4.3 SEO

- `<title>`: "Implantes e Invisalign em Santa Mônica | Florianópolis Odontologia Premium".
- Meta description, canonical, Open Graph (`og:image` 1200×630 com foto real + logo), `og:locale pt_BR`, Twitter card.
- JSON-LD `Dentist` (subtipo de `MedicalBusiness`/`LocalBusiness`): nome, endereço, telefone, horário (`openingHoursSpecification`), `sameAs` Instagram, `medicalSpecialty` só com valores documentados. Sem `aggregateRating` (não há avaliações coletadas).
- `lang="pt-BR"`, um `<h1>`, hierarquia de títulos correta.
- **Demo:** `<meta name="robots" content="noindex, nofollow">` + `robots.txt` bloqueando, para não competir com o site oficial nem ser indexado sem autorização. Removidos só com aprovação da clínica.

### 4.4 Acessibilidade (WCAG 2.2 AA)

Contraste verificado (doc 02), foco visível, link "pular para o conteúdo", menu com `aria-expanded` e foco preso, acordeão nativo, alvos ≥ 44 px, `alt` descritivo, ícones decorativos `aria-hidden`, iframe com `title`, `prefers-reduced-motion` respeitado.

### 4.5 Metas de desempenho (Lighthouse mobile)

Performance ≥ 95, Acessibilidade 100, Boas práticas ≥ 95, SEO ≥ 90 (o noindex intencional pode descontar). LCP < 2,0 s, CLS < 0,05, INP < 200 ms. Peso total da primeira carga < 600 KB.

## 5. Deploy

- Repositório público `carlosabdoamaral/lp-florianopolis-odontologia-premium`, branch `main`.
- GitHub Pages por Actions; `site: 'https://carlosabdoamaral.github.io'`, `base: '/lp-florianopolis-odontologia-premium'`.
- Fotos brutas (`_raw/`) e documentos comerciais **não** vão para o repositório.

## 6. Riscos

| Risco | Mitigação |
|---|---|
| Fotos em baixa resolução comprometem o visual premium | recortes editoriais, tratamento uniforme, nunca ampliar além de 1,5×; alternativa: imagens ilustrativas identificadas (decisão do usuário) |
| Uso de fotos e nome da clínica sem autorização | demo com noindex, aviso no rodapé "Demonstração não oficial", pendências listadas |
| Normas do CFO | revisão de compliance (doc 03, parte B) antes de concluir; nenhum preço, promessa, depoimento ou credencial não verificada |
| Logo só em PNG 421 px | suficiente para header; pedir vetor |
