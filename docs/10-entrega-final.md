# 10 — Entrega final

## Links

- Site (demonstração): https://carlosabdoamaral.github.io/lp-florianopolis-odontologia-premium/
- Repositório (público): https://github.com/carlosabdoamaral/lp-florianopolis-odontologia-premium

## O que foi entregue

Landing page de página única, em português, com foco em implantes e Invisalign e conversão pelo WhatsApp.

Seções, na ordem:

1. Hero: "Implantes e Invisalign em Santa Mônica.", foto da sala de espera, CTA de WhatsApp e telefone, três destaques (2002, centro cirúrgico próprio, 180 m²+).
2. Implantodontia: texto, três etapas numeradas, foto do centro cirúrgico, CTA com mensagem própria de WhatsApp.
3. Invisalign: fundo marinho, quatro pontos, foto do consultório, CTA com mensagem própria.
4. Estrutura: mosaico de fotos do acervo (sala de espera, centro cirúrgico, fachada, consultório) e diferenciais.
5. Clínica e especialidades: Dr. Fernando J. dos Santos (CRO-SC 3761), 12 áreas, nota sobre a lista de profissionais.
6. História: 2002 (San Raphael), outubro de 2020 (Santa Mônica), hoje; linha do tempo.
7. Contato e localização: endereço, telefone, horário, estacionamento, rota no Google Maps e mapa que só carrega ao clicar.
8. FAQ: as 7 perguntas do briefing, em acordeão nativo (`details`).
9. CTA final e rodapé com responsável técnico, avisos e aviso de demonstração.
10. Botão flutuante de WhatsApp, escondido no hero, no CTA final e no rodapé.

## Medição

Eventos enviados ao `dataLayer` (e ao `gtag`, se existir), com `location` e `channel`:

| Evento | Onde |
|---|---|
| `schedule_click_hero` | CTA do hero |
| `schedule_click_section` | CTAs de Implantes, Invisalign, CTA final, rodapé, menu |
| `whatsapp_float_click` | Botão flutuante |
| `phone_click` | Todos os links de telefone |
| `map_open` | Rota no Google Maps e mapa embutido |

GTM/GA4 só carregam com `PUBLIC_GTM_ID`/`PUBLIC_GA4_ID` definidos. Nenhum ID foi inventado.

## Conformidade (CFO)

- Nenhum preço, depoimento, avaliação, antes e depois ou promessa de resultado.
- "Sedação" removida (exige habilitação específica não confirmada).
- Especialidades acompanhadas de nota sobre a lista de profissionais com CRO.
- Responsável técnico com CRO no rodapé; inscrição da clínica marcada como "a informar".
- Invisalign citado como marca da Align Technology; sem selo de provedor.
- Página com `noindex` e aviso de demonstração enquanto não for aprovada pela clínica.

## Verificação feita

- `astro check`: 0 erros, 0 avisos. Build de produção OK.
- Inspeção visual em 390×844 e 1440×900 (seções completas) e 375×667, 768 e 1024 (primeira dobra).
- Sem rolagem horizontal no celular; console sem erros; links de WhatsApp, telefone e rota conferidos.
- Menu mobile: `aria-expanded`, foco preso, Esc e `inert` funcionando.

## Pendências para produção

- Inscrição da clínica no CRO-SC e lista de profissionais com CRO.
- Domínio, IDs de GTM/GA4 e banner de consentimento.
- Lighthouse não foi rodado formalmente.
- Autorização da clínica para uso das fotos do acervo e do retrato do Dr. Fernando.
