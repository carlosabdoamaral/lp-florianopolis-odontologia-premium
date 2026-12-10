# 07 — Decisões técnicas

| # | Decisão | Motivo |
|---|---|---|
| 1 | Astro 7 + TypeScript estrito, saída estática | Componentes e tipagem sem runtime de framework no navegador (doc 04). Aprovado em 09/12/2026 |
| 2 | Conteúdo em `src/content/site.ts`, fotos em `src/content/images.ts` | Uma fonte por fato; troca de texto e imagem sem mexer em componentes |
| 3 | Fontes auto-hospedadas e reduzidas com fontTools | Newsreader: eixo `opsz` limitado a 20–72 e peso 400–500 (57 KB); itálico estático (21 KB); Manrope subset latino (21 KB). Antes: 132 + 147 + 25 KB |
| 4 | Fotos tratadas por `scripts/tratar-fotos.py` | Correção leve e uniforme (cor, contraste, vermelhos atenuados), sem alterar conteúdo; Astro gera AVIF/WebP |
| 5 | Header sólido no celular; no desktop transparente só sobre a coluna navy | Logo branco/dourado não tem contraste sobre as fotos claras; gradiente vetado pelo briefing |
| 6 | Animação de entrada do hero só com `transform` (sem opacidade) | Texto e CTA nunca dependem da animação para aparecer; não atrasa o LCP |
| 7 | Menu mobile com `inert`, foco preso e Esc | Acessibilidade de teclado e leitor de tela |
| 8 | Rastreamento por delegação de clique em `[data-track]` | Um único listener; novos CTAs só precisam dos atributos |
| 9 | GTM/GA4 só com variáveis `PUBLIC_GTM_ID`/`PUBLIC_GA4_ID`; Consent Mode v2 em `denied` | Sem IDs fictícios; LGPD |
| 10 | `noindex` + `robots.txt` bloqueando | Demonstração não pode competir com o site oficial nem ser indexada sem autorização |
| 11 | "Sedação" fora dos textos | Res. CFO-295/2026 exige habilitação; aguardando confirmação da clínica |
| 12 | Pesquisa de mercado completa fora do repositório público | Contém análise de concorrentes nomeados; fica no material privado do projeto |
