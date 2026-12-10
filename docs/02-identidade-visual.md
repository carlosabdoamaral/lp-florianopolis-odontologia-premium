# 02 — Identidade visual e direção de arte

Status: **proposta, aguardando aprovação.** Reutilizável na landing page e na proposta comercial em PDF.

## 1. Análise da marca

| Aspecto | Observado | Fonte |
|---|---|---|
| Logo | Dente estilizado em traço contínuo, com faixa dourada que atravessa e sublinha "FLORIANÓPOLIS"; "ODONTOLOGIA" espaçado; "PREMIUM" em dourado, caixa alta, tracking largo | `_raw/img/cropped-Logo-...png` |
| Cores do logo | Dourado com gradiente metálico (#e0c890 a #b89058); branco; selo redondo em marinho #182848 | amostragem de pixels |
| Cores do site atual | Dourado #cbaa5a e #d2b987 em títulos; azul #1e346e pontual; cinza #3d3d3d | CSS do site |
| Tipografia atual | Títulos em Optima ("optimamedium"), textos em Roboto | CSS do site |
| Ambiente físico (fotos 2023) | Sofá chesterfield azul-marinho, lustre de cristal, molduras douradas, marcenaria branca, tapete cinza-azulado, piso claro | fotos da sala de espera |
| Tom de comunicação | Formal, institucional, "humanização", "atendimento Premium" | textos do site |
| Personalidade | Tradição, cuidado, solidez; um toque clássico (lustre, Optima, dourado) | síntese |

**Leitura:** a marca já é marinho + dourado, e o ambiente real repete essas cores. A direção não precisa inventar paleta: precisa **refinar**. Tirar o metálico e o excesso, dar respiro e tipografia editorial.

## 2. Conceito criativo: "A clínica como lugar"

Premium Healthcare Experience contado como um projeto de arquitetura: a página apresenta a clínica como um **endereço** em Santa Mônica, com ambientes, percurso e tempo (desde 2002), e não como uma lista de procedimentos.

Três ideias guiam as decisões:

1. **Planta baixa.** Elementos gráficos discretos derivados de desenho técnico de arquitetura: linhas finas (1 px) em dourado suave, numeração de seções ("01 — Implantes"), legendas de foto como pranchas ("Centro cirúrgico · Santa Mônica"), a medida "180 m²" tratada como cota. Substitui ícones.
2. **Marinho como noite, marfim como dia.** Alternância de seções escuras (hero, Invisalign, CTA final) e claras (implantes, estrutura, história), criando ritmo de leitura sem cards repetidos.
3. **A linha dourada do logo.** A faixa que atravessa o dente vira o fio condutor visual: um traço horizontal fino que aparece sob títulos e conecta a linha do tempo. Uso parcimonioso.

## 3. Paleta

Contraste calculado pela fórmula WCAG 2.x (luminância relativa).

| Token | Hex | Papel |
|---|---|---|
| `--navy-950` | #0F1A2E | fundo mais profundo (hero, rodapé) |
| `--navy-900` | #16233F | marinho da marca (derivado de #182848 do selo) |
| `--navy-700` | #2A3D63 | bordas e estados sobre marinho |
| `--gold-500` | #C2A066 | dourado da marca, dessaturado (do #cbaa5a do site), sem gradiente |
| `--gold-300` | #DCC79B | dourado claro: texto de destaque sobre marinho |
| `--gold-700` | #7D5F28 | dourado escuro: texto/links sobre claro |
| `--ivory-50` | #FBF9F5 | fundo claro principal |
| `--ivory-100` | #F7F3EC | fundo claro alternativo (branco quente) |
| `--sand-200` | #E9E1D3 | bege: blocos secundários, divisores |
| `--stone-600` | #5F5A52 | texto secundário sobre claro |
| `--ink-900` | #1B2233 | texto principal sobre claro |
| `--mist-300` | #B8C0CF | texto secundário sobre marinho |

### Pares verificados

| Texto | Fundo | Razão | Uso permitido |
|---|---|---|---|
| ink-900 | ivory-100 | 14,35 | texto corrido |
| stone-600 | ivory-100 | 6,18 | texto secundário |
| gold-700 | ivory-100 | 5,36 | links, eyebrows, números sobre claro |
| ink-900 | sand-200 | 12,22 | texto em bloco bege |
| stone-600 | sand-200 | 5,27 | texto secundário em bege |
| ivory-100 | navy-900 | 14,10 | texto sobre marinho |
| gold-300 | navy-900 | 9,42 | destaques sobre marinho |
| gold-500 | navy-900 | 6,32 | eyebrows/linhas sobre marinho |
| mist-300 | navy-900 | 8,53 | texto secundário sobre marinho |
| navy-900 | gold-500 | 6,32 | botão primário (texto marinho em dourado) |
| white | navy-900 | 15,60 | botão sobre claro |

Texto ou logo **nunca sobre fotografia**: as fotos do acervo são claras (paredes bege e brancas) e não há contraste garantido; gradiente/scrim está vetado pelo briefing. Por isso o header é sólido no celular e o texto do hero/CTA final fica sempre sobre navy.

Regras: **gold-500 nunca como texto sobre fundo claro** (contraste insuficiente). Dourado em no máximo ~8% da área de cada tela. Sem gradientes, sem efeito metálico; o metálico fica só dentro do logo original.

## 4. Tipografia

| Papel | Família | Por quê |
|---|---|---|
| Títulos selecionados | **Newsreader** (variável, eixo de tamanho óptico; itálico para ênfase) | Serifada editorial, calorosa, ótima em tamanhos grandes e legível no celular. Conversa com o ar clássico da Optima do logo sem copiar |
| Texto, navegação, botões | **Manrope** (variável) | Sans contemporânea, aberta, boa leitura em telas pequenas, números tabulares para horários e telefone |

Ambas Google Fonts (licença SIL OFL), auto-hospedadas em WOFF2 com subset latino, `font-display: swap`, preload só da fonte do título do hero.

Escala (fluida com `clamp`, base 16 px no celular, 17 px no desktop):

| Token | Celular → Desktop | Uso |
|---|---|---|
| `display` | 40 → 76 px, Newsreader 400, entrelinha 1,04, tracking −0,02em | título do hero |
| `h2` | 32 → 54 px, Newsreader 400 | títulos de seção |
| `h3` | 21 → 26 px, Newsreader 500 | subtítulos |
| `lead` | 18 → 21 px, Manrope 400, entrelinha 1,55 | textos de apoio |
| `body` | 16 → 17 px, Manrope 400, entrelinha 1,65 | texto corrido |
| `eyebrow` | 12 → 13 px, Manrope 600, caixa alta, tracking 0,16em | numeração de seção, legendas |
| `small` | 14 px | rodapé, avisos |

Medida de linha: 60–70 caracteres no texto corrido.

## 5. Espaçamento, grid e breakpoints

- Escala de espaço (base 4): 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 160.
- Ritmo vertical entre seções: 96 px no celular, 160 px no desktop.
- Grid: 4 colunas no celular (margem 20 px), 8 no tablet, 12 no desktop (máx. 1280 px, gutter 24–32 px). Composições assimétricas (texto em 5 colunas, imagem em 7, com sangria à direita).
- Breakpoints (mobile-first): 600, 900, 1200, 1440 px.

## 6. Tratamento de imagens

As fotos disponíveis são de celular (1024–1600 px). A direção compensa com:

- **Recortes editoriais**, não full-bleed em 4K: proporções 4:5 e 3:4 verticais, 16:10 em destaques; imagem nunca exibida acima de ~1,5× sua resolução nativa.
- **Correção leve e uniforme**: balanço de branco mais quente, leve redução de saturação de elementos vermelhos (cadeira do consultório 1), sombras abertas. Sem alterar conteúdo, sem remover objetos, sem IA generativa sobre as fotos reais.
- **Legenda tipo prancha** em cada foto: ambiente + "foto do acervo da clínica". Imagens provisórias, se usadas, recebem "imagem ilustrativa".
- Formatos: AVIF + WebP + JPEG fallback, `srcset` e `sizes`, `loading="lazy"` fora do hero, `fetchpriority="high"` na imagem do hero, dimensões explícitas (sem CLS).
- Fotos escolhidas sem pacientes e sem personagens licenciados (ver doc 01, seção 7.2).

## 7. Componentes

| Componente | Especificação |
|---|---|
| Botão primário | fundo gold-500, texto navy-900, Manrope 600 16 px, altura 52 px (≥ 44 px de alvo), raio 2 px (quase reto, arquitetônico), ícone de WhatsApp em linha à esquerda. Hover: fundo gold-300, seta desliza 4 px. Foco: anel 2 px ivory + 2 px navy |
| Botão secundário | contorno 1 px na cor do texto, fundo transparente, mesmo tamanho. Hover: preenchimento suave |
| Link de texto | gold-700 sobre claro / gold-300 sobre marinho, sublinhado 1 px com offset 4 px |
| Header | transparente sobre o hero (logo original), vira navy-950 sólido com borda inferior 1 px navy-700 após 80 px de rolagem; altura 72 → 64 px |
| Menu mobile | painel tela cheia navy-950, links em Newsreader 32 px numerados (01–05), CTA fixo no rodapé do painel, foco preso enquanto aberto, Esc fecha |
| Linha dourada | 1 px gold-500, 48–96 px de largura, sob eyebrows |
| Item de diferencial | número/cota grande em Newsreader + rótulo em eyebrow + 1–2 linhas de texto. Sem caixa, sem sombra, separado por linha fina |
| Acordeão (FAQ) | `<details>/<summary>` nativo, divisores de 1 px, ícone "+" que gira 45°, abertura com transição de altura |
| WhatsApp flutuante | círculo 56 px, navy-900 com ícone gold-300, canto inferior direito, 16 px da borda (+ safe-area); esconde enquanto o CTA do hero está visível e sobre o CTA final para não duplicar; rótulo acessível "Agendar avaliação pelo WhatsApp" |

Bordas: 1 px. Raios: 2 px (botões), 0 (imagens). Sombras: praticamente nenhuma; uma sombra difusa única para o botão flutuante.

## 8. Movimento

| Efeito | Duração/curva | Onde |
|---|---|---|
| Fade + subida de 16 px na entrada | 600 ms, cubic-bezier(0.22, 1, 0.36, 1) | blocos de texto, uma vez por elemento |
| Revelação de imagem por máscara (clip-path de baixo para cima) | 900 ms, mesma curva | fotos principais |
| Escalonamento | 80 ms entre itens | diferenciais, especialidades, linha do tempo |
| Linha dourada que se desenha | 800 ms | sob títulos e na linha do tempo |
| Leve zoom-out da foto do hero na carga | 1,2 s, 1.06 → 1 | hero (só uma vez) |
| Header | 250 ms em fundo/altura | rolagem |
| Acordeão | 300 ms | FAQ |

Sem parallax, sem scroll hijacking, sem loop. `prefers-reduced-motion: reduce` desliga todos (conteúdo visível de imediato). Implementação com IntersectionObserver + CSS; sem biblioteca de animação.

## 9. Aplicação na proposta em PDF

Mesma paleta e tipografia; capa com a foto da sala de espera e logo original sobre navy-950; pranchas numeradas; linha dourada como divisor.
