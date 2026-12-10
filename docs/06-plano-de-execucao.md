# 06 — Plano de execução

Status: **aprovado em 09/12/2026** com todas as recomendações (ver seção 5).

## 1. Resumo

| Item | Proposta | Documento |
|---|---|---|
| Empresa | Clínica multidisciplinar em Santa Mônica desde 2002; centro cirúrgico próprio, 180 m²+, estacionamento, acessibilidade; foco da demo em implantes e Invisalign | 01 |
| Identidade | Marinho #16233F + dourado dessaturado #C2A066 + marfim #F7F3EC; Newsreader + Manrope; sem metálico, sem gradiente | 02 |
| Conceito | "A clínica como lugar": linguagem de planta de arquitetura (cotas, pranchas, numeração), alternância noite/dia, a linha dourada do logo como fio condutor | 02 |
| Referências (lidas só como texto, sem revisão visual; revisar no Marco B) | Marylebone Smile Clinic, Herzel, Aesop, Lanserhof, Aman, La Prairie (direção); Carneiro, SC Implantes, COI (concorrentes) | 03 |
| Arquitetura | Astro 5 + TypeScript, estático, zero JS de framework, GitHub Pages via Actions | 04 |
| Estrutura | 9 seções do briefing + header, menu mobile, WhatsApp flutuante, rodapé com RT | 05 |

## 2. Compliance aplicado ao projeto (doc 03, parte B)

Regras que entram no código e no texto desde o início. Fonte: [P] texto primário lido; [S] lido em compilação de terceiros (Código 118/2012 via CRO-MG, CFO-271/2025 via legisweb); [I] interpretação.

1. Rodapé com nome e CRO do responsável técnico e espaço para a inscrição da clínica no CRO-SC (Código de Ética, art. 43 [S]; checklist de fiscalização CFO ago/2026 [P]).
2. Nenhum preço, desconto, parcelamento, gratuidade ou "avaliação sem custo" (art. 44, I [S]).
3. Nenhuma promessa de resultado ou prazo, nenhum "sem dor", "o melhor", "o mais completo" (Res. CFO-196/2019, art. 2º §1º [P]).
4. Nenhum antes e depois, nenhuma imagem de procedimento, nenhuma foto com paciente (Res. 196/2019, arts. 2º e 3º [P]).
5. Sem depoimentos ou avaliações.
6. Invisalign citado como tratamento oferecido; sem "Top Doctor Platinum", sem selo nem logo da marca até a clínica confirmar.
7. **Sedação:** a Res. CFO-295/2026 (10/07/2026) criou habilitações para sedação. O texto do briefing será mantido com a ressalva "conforme indicação profissional e disponibilidade" e marcado como pendente de confirmação da habilitação.
8. **Especialidades:** se a clínica divulga especialidades, precisa disponibilizar ao público a lista de profissionais com suas especialidades registradas (art. 43 §2º [S]). A demo mostra as 12 áreas do site atual com a nota "Profissionais e especialidades registradas: lista a ser fornecida pela clínica". Na versão oficial, essa lista entra antes de publicar.
9. "Centro cirúrgico" é fato do site atual; a licença sanitária fica nas pendências para a versão oficial.
10. Demo com `noindex`, aviso de "demonstração não oficial" no rodapé e legenda de origem em cada foto.

O documento 03 não é parecer jurídico; o capítulo de publicidade do CFO está em revisão. Reconferir antes da publicação oficial.

## 3. Marcos

Cada marco termina com prévia no navegador, docs atualizados, commit/push (a partir do B) e **pausa para sua aprovação**.

| Marco | Entrega | Critério de aprovação |
|---|---|---|
| **A — Pesquisa e direção** (este) | Docs 01–06 | Você aprova direção, arquitetura, estrutura e as decisões da seção 5 |
| **B — Repositório e primeira dobra** | Repo público `lp-florianopolis-odontologia-premium`; Astro + TS; tokens, fontes, fotos tratadas (AVIF/WebP); header, menu mobile, hero completo; noindex; deploy automático configurado | Hero aprovado em 390 px e 1440 px; CTA visível sem rolar no celular |
| **C — Seções** | Implantes, Invisalign, Estrutura, Especialidades, História, Localização (mapa), FAQ, CTA final, rodapé, WhatsApp flutuante | Todas as seções com conteúdo do briefing, links funcionando |
| **D — Movimento, SEO e medição** | Revelações na rolagem, linha dourada, acordeão, header; reduced-motion; JSON-LD Dentist, OG, favicon; `tracking.ts` com os 5 eventos e preparação GTM/GA4 por variável de ambiente | Eventos visíveis no `dataLayer`; animações suaves e desligáveis |
| **E — Revisão e acabamento** | Auditoria em paralelo: acessibilidade, performance (Lighthouse mobile), fatos e compliance, código e segurança; ajustes em celular, tablet, notebook e desktop | Lighthouse mobile ≥ 95 / 100 / ≥ 95; zero fato sem fonte; zero erro no console |
| **F — Documentação e deploy** | Docs 07–10, README; GitHub Pages publicado e inspecionado no endereço real | URL pública validada em celular e desktop |
| **G — Proposta comercial** | PDF no padrão Trapiche, com a identidade deste projeto (só depois da sua aprovação do site no ar) | Sua aprovação do PDF |

## 4. Subagentes

Equipe enxuta, criada por necessidade real:

| Quando | Agente | Por quê |
|---|---|---|
| Marco A (feito) | pesquisador | pesquisa de mercado e normas do CFO, em paralelo à extração de ativos |
| Marco C | copywriter | revisar os textos *(rascunho)* do doc 05 com as regras do CFO, enquanto eu implemento |
| Marco E | auditor-acessibilidade, auditor-performance, verificador-fatos, privacidade-legal (em paralelo) | revisões independentes que não editam código |
| Marco G | comercial | proposta em PDF |

Implementação (B–D) e integração ficam comigo, para manter a consistência visual. Sem testes automatizados.

## 5. Decisões que dependem de você

1. **Fotos:** usar as fotos reais do acervo do site (2021/2023, celular, uso a autorizar), com recortes editoriais e tratamento leve? Ou imagens ilustrativas de banco nos slots hero/implantes/invisalign, com selo "imagem ilustrativa"? **Recomendação: fotos reais.** A sala de espera já é marinho e dourado, e mostrar a clínica real convence mais o dono do que qualquer foto de banco.
2. **Arquitetura:** Astro + TS (recomendado) ou Vue + vite-ssg (opção A da skill)?
3. **Retrato do Dr. Fernando** na seção Equipe (foto do site atual)? Recomendação: sim, identificado como fundador e responsável técnico.
4. **Mensagens de WhatsApp por seção** ("...para implantes", "...conhecer o Invisalign") ou uma única mensagem do briefing? Recomendação: por seção.
5. **Sedação** (aparece em Estrutura, FAQ 4 e Implantes): manter o texto do briefing com a ressalva "conforme indicação profissional e disponibilidade", ou retirar a palavra "sedação" da demo até a clínica confirmar a habilitação exigida pela Res. CFO-295/2026 (há notícia não verificada de contestação do CFM)? Recomendação: retirar da demo, manter "centro cirúrgico próprio".
6. **Especialidades:** ciente de que a versão oficial fica bloqueada até a clínica fornecer a lista de profissionais e especialidades registradas (art. 43 §2º)? A demo mostra as 12 áreas com nota de pendência.
7. **Textos *(rascunho)*** do doc 05 (implantes, Invisalign, especialidades): aprovar como estão ou ajustar?

## 6. Organização

```
06_LEADS/leads-florianopolis-sc-2026-12-09/
├─ 02-florianopolis-odontologia-premium/   # pesquisa, briefing, docs, _raw (privado)
└─ lp-florianopolis-odontologia-premium/   # repositório público (criado no Marco B)
```

Os docs 01–06 serão copiados para `docs/` do repositório no Marco B (sem `_raw/` e sem material comercial).

## 7. Decisões aprovadas (09/12/2026)

1. Fotos reais do acervo do site, com recortes editoriais e legenda de origem.
2. Astro 5 + TypeScript.
3. Retrato do Dr. Fernando na seção Equipe, como fundador e responsável técnico.
4. Mensagem de WhatsApp por seção (geral, implantes, Invisalign).
5. A palavra "sedação" sai da demo (Estrutura, FAQ 4, Implantes) até a clínica confirmar a habilitação (Res. CFO-295/2026). Mantido "centro cirúrgico próprio".
6. Especialidades: 12 áreas com nota de pendência; versão oficial bloqueada até a lista de profissionais (art. 43 §2º).
7. Textos *(rascunho)* do doc 05 aprovados como estão (com o ajuste do item 5).
