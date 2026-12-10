# 08 — Histórico de desenvolvimento

## 09/12/2026 — Marco A: pesquisa e direção
Pesquisa da clínica, extração de logo, cores e fotos do site institucional, pesquisa de mercado e normas do CFO, direção de arte, arquitetura, estrutura e plano (docs 01–06). Aprovado com todas as recomendações.

## 09/12/2026 — Marco B: repositório e primeira dobra
- Projeto Astro 7 + TS criado do zero (sem template).
- Tokens, CSS base, fontes reduzidas, 9 fotos tratadas, favicons e imagem Open Graph.
- Layout com SEO (title, description, canonical, Open Graph, JSON-LD Dentist), `noindex`, preparação de GTM/GA4.
- Header (sólido no celular, transparente→sólido no desktop), menu mobile em tela cheia, hero completo.
- Rastreamento de cliques (`dataLayer`) verificado no navegador.
- Validação: `astro check` sem erros; build ok; layout conferido em 375×667, 390×844, 768×1024, 1024×768 e 1440×900; nos celulares os dois CTAs ficam dentro da primeira tela (375×667: botão principal termina em 559 px); console sem erros.
- Pendente: seções 02–09, rodapé e WhatsApp flutuante (Marco C).
- Repositório público criado: https://github.com/carlosabdoamaral/lp-florianopolis-odontologia-premium (branch `main`).
- GitHub Pages por Actions. O primeiro deploy falhou porque o ambiente `github-pages` só aceitava a branch `master`; a regra foi ajustada para `main` e o deploy passou.
- Publicado e conferido em https://carlosabdoamaral.github.io/lp-florianopolis-odontologia-premium/ (celular 390×844 e desktop 1440×900): imagens e fontes carregando, `noindex` presente, JSON-LD presente, console sem erros.

## Marco C a F — seções, rodapé, documentação e deploy

- O usuário pediu para seguir até o final sem novas aprovações intermediárias.
- Criados `SectionHead`, as seções Implantes, Invisalign, Estrutura, Especialidades, História, Localização, FAQ e CTA final, além de `Footer` e `WhatsAppFloat`.
- Mapa do Google carregado só após clique (privacidade e performance).
- FAQ com `details`/`summary` nativos e animação por `::details-content`.
- Correção: `Photo` e `SectionHead` passaram a repassar os atributos de escopo do Astro, sem isso as classes de posicionamento do pai não eram aplicadas.
- Documentos 09 (deploy) e 10 (entrega final) criados.
