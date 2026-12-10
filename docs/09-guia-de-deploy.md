# 09 — Guia de deploy

## Publicação atual

- Hospedagem: GitHub Pages, publicado pelo GitHub Actions (`.github/workflows/deploy.yml`).
- URL: https://carlosabdoamaral.github.io/lp-florianopolis-odontologia-premium/
- Gatilho: todo push na branch `main`, ou execução manual em Actions > "Deploy no GitHub Pages" > Run workflow.
- O build roda `astro check && astro build` em Node 24 e publica a pasta `dist/`.

## Configuração do repositório

1. Settings > Pages > Source: **GitHub Actions**.
2. Settings > Environments > `github-pages` > Deployment branches: a branch `main` precisa estar liberada. O primeiro deploy deste projeto falhou porque só `master` estava permitida.
3. Variáveis opcionais (Settings > Secrets and variables > Actions > Variables):
   - `PUBLIC_GTM_ID`: ID do Google Tag Manager (`GTM-XXXXXXX`).
   - `PUBLIC_GA4_ID`: ID do GA4 (`G-XXXXXXXXXX`), usado só se não houver GTM.
   Sem essas variáveis nenhum script de terceiros é carregado.

## Rodar localmente

```bash
npm ci
npm run dev       # http://localhost:4321/lp-florianopolis-odontologia-premium/
npm run build     # astro check + build em dist/
npm run preview
```

Requer Node 22.23.4 ou mais novo.

## Passar para produção (domínio da clínica)

1. Em `astro.config.mjs`, trocar `site` pelo domínio final e remover `base` (ou definir `base: '/'`).
2. Criar `public/CNAME` com o domínio e apontar o DNS (registro CNAME para `carlosabdoamaral.github.io`, ou registros A do GitHub Pages para o domínio raiz).
3. Remover o bloqueio de indexação: em `src/layouts/Base.astro`, retirar a meta `robots` `noindex, nofollow`; em `public/robots.txt`, trocar `Disallow: /` por `Allow: /` e adicionar o sitemap.
4. Remover o aviso de demonstração do rodapé (`rodape.avisoDemo` em `src/content/site.ts`).
5. Preencher `clinica.inscricaoClinicaCRO` e confirmar a lista de profissionais com número de CRO (exigência do CFO para anúncio de especialidades).
6. Definir `PUBLIC_GTM_ID` ou `PUBLIC_GA4_ID` e incluir banner de consentimento antes de liberar `analytics_storage` (o Consent Mode começa como `denied`).

## Problemas comuns

- **Branch "main" is not allowed to deploy to github-pages**: liberar `main` no ambiente `github-pages` (item 2).
- **Imagens ou fontes 404**: todo caminho interno deve passar pelo `import.meta.env.BASE_URL` ou por `astro:assets`; nunca escrever `/` fixo.
- **Cache antigo**: o Pages pode levar até 10 minutos para servir a versão nova. Recarregar sem cache.
