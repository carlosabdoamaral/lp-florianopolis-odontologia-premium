# 05 — Estrutura da landing page

Status: **proposta, aguardando aprovação.** Segue a ordem de seções do briefing. Textos entre aspas são do briefing; textos marcados *(rascunho)* são propostas a revisar antes da implementação, todas sem promessa de resultado, preço ou credencial não verificada.

Ritmo de fundos: **escuro → claro → escuro → claro → bege → claro → claro → bege → escuro**. Nenhuma seção repete a composição da anterior.

## Elementos globais

**Header.** Logo original à esquerda; links Implantes · Invisalign · Estrutura · Clínica · Contato (âncoras); botão "Agendar avaliação" (WhatsApp, `schedule_click_section`/`header`); telefone discreto no desktop. Transparente sobre o hero, navy sólido após rolagem. No celular: logo + botão hambúrguer (menu tela cheia, links numerados, CTA e telefone no rodapé do painel).

**WhatsApp flutuante.** Aparece depois que o CTA do hero sai da tela; some quando o CTA final está visível; posicionado com `safe-area-inset`; não cobre o botão do rodapé (margem inferior extra no final da página).

**Rodapé (navy-950).** Logo; endereço completo; telefone; WhatsApp; horário; Instagram; "Responsável técnico: Dr. Fernando J. dos Santos — CRO-SC 3761"; espaço para inscrição da clínica no CRO-SC (pendente); avisos: "As informações desta página têm caráter informativo e não substituem a avaliação profissional. A indicação de cada tratamento depende de avaliação clínica." e "Demonstração não oficial desenvolvida por Carlos Amaral para apresentação à clínica. Fotos do acervo do site institucional, uso sujeito a autorização." (removido na versão oficial).

## 01 — Hero (navy-950)

- **Composição (desktop):** grade assimétrica. À esquerda (5 colunas), título "Implantes e Invisalign em Santa Mônica." em Newsreader display (a palavra "Invisalign" sem itálico, por ser marca; "Santa Mônica" em itálico dourado-claro), texto de apoio, dois botões. À direita (7 colunas, sangrando até a borda), foto vertical da sala de espera (sofá marinho e lustre) com legenda de prancha "Sala de espera · acervo da clínica". Na base, faixa fina com os três destaques separados por linhas verticais: **2002** atendimento desde · **Centro cirúrgico** próprio · **180 m²+** de estrutura.
- **Celular:** header navy sólido desde o início (a foto é clara e o logo branco/dourado sumiria sobre ela); foto em faixa abaixo do header (~28–32% da altura, em `svh`); depois título, apoio e o botão "Agendar avaliação" dentro da primeira tela; "Ligar para a clínica" logo abaixo; destaques compactos abaixo da dobra. Nada acima do título. Aceite medido em **375×667** e 390×844: se não couber, a faixa da foto encolhe, nunca o botão sai da tela.
- **Desktop:** o header transparente fica sobre a coluna de texto (fundo navy), não sobre a foto.
- **Texto:** "Clínica em Florianópolis desde 2002, com centro cirúrgico próprio e uma estrutura completa para cuidar do seu sorriso."
- **CTAs:** "Agendar avaliação" (primário, WhatsApp, `schedule_click_hero`); "Ligar para a clínica" (secundário, `tel:+554832234100`, `phone_click`).
- **Movimento:** foto com zoom-out leve na carga; título e botões em fade escalonado; nada que atrase o LCP (a foto é o LCP e não espera animação).

## 02 — Implantodontia (ivory-50) · âncora `#implantes`

- **Composição:** numeração "01 — Implantodontia" + linha dourada. Texto à esquerda; à direita, foto do centro cirúrgico (vazio) em 4:5 com legenda "Centro cirúrgico · acervo da clínica". Abaixo do texto, quatro tópicos em lista editorial numerada (sem ícones, sem caixas), separados por linhas finas.
- **Título:** "Recupere a confiança em cada sorriso."
- **Texto *(rascunho)*:** "O tratamento com implantes começa por uma avaliação cuidadosa da sua saúde bucal. A partir dela, o profissional explica as possibilidades indicadas para o seu caso e planeja cada etapa com você."
- **Tópicos *(rascunho)*:**
  1. *Avaliação individualizada* — exame clínico e, quando indicado, de imagem, para entender cada caso.
  2. *Planejamento do tratamento* — etapas, prazos e cuidados explicados antes de começar.
  3. *Estrutura cirúrgica própria* — procedimentos realizados no centro cirúrgico da clínica, com recursos de sedação conforme indicação profissional.
  4. *Integração entre especialidades* — implantodontia, prótese, periodontia e cirurgia no mesmo endereço.
- **CTA:** "Agendar avaliação para implantes" (`schedule_click_section`/`implantes`).

## 03 — Invisalign (navy-900) · âncora `#invisalign`

- **Composição diferenciada:** seção escura com o título grande centralizado-à-esquerda ocupando a largura; abaixo, duas colunas: foto do Consultório 1 (o consultório de Estética Dental e Invisalign, fato documentado) em 3:4 com legenda; ao lado, quatro pontos em grade 2×2 com números em Newsreader dourado-claro. Uma linha dourada horizontal atravessa a seção (referência à faixa do logo).
- **Título:** "Um novo caminho para transformar seu sorriso."
- **Texto *(rascunho)*:** "O Invisalign é um sistema de alinhadores transparentes e removíveis usado em tratamentos ortodônticos. Na clínica, o atendimento acontece em um consultório dedicado à estética dental e ao Invisalign."
- **Pontos *(rascunho)*:**
  1. *Alinhadores transparentes* — tecnologia de alinhadores removíveis, sob medida.
  2. *Planejamento individualizado* — o plano ortodôntico é feito a partir da avaliação de cada paciente.
  3. *Acompanhamento profissional* — consultas de acompanhamento durante todo o tratamento.
  4. *Indicação após avaliação* — o profissional avalia se os alinhadores são adequados ao seu caso.
- **Sem** selo, nível ("Top Doctor Platinum") ou logo da Invisalign até a confirmação. A palavra Invisalign aparece como nome do tratamento (marca registrada da Align Technology; nota no rodapé).
- **CTA:** "Quero conhecer o Invisalign" (`schedule_click_section`/`invisalign`).

## 04 — Estrutura e diferenciais (ivory-100) · âncora `#estrutura` — seção de destaque

- **Composição:** a seção mais longa. Título grande + legenda "Rua Neri Cardoso Bitencourt, 328". Grade editorial assimétrica de fotos (desktop: uma grande 7 col. + duas empilhadas 5 col.; depois faixa com três menores): sala de espera, recepção (sem pessoas), centro cirúrgico, consultório, fachada com estacionamento. Cada foto com legenda de prancha.
- Intercalados às fotos, os cinco diferenciais como **cotas de planta**: valor/nome grande em Newsreader, linha fina, texto curto. Sem ícones.
- **Título:** "Uma estrutura completa para cuidar de você."
- **Diferenciais (textos do briefing):**
  - **Centro cirúrgico próprio** — "Estrutura para procedimentos cirúrgicos, com recursos de sedação inalatória e acompanhamento médico, conforme disponibilidade e indicação profissional."
  - **Mais de 180 m²** — "Ambientes planejados para atendimento odontológico e integração de especialidades."
  - **Estacionamento próprio** — "Mais comodidade para quem visita a clínica."
  - **Acessibilidade** — "Estrutura com recursos de acessibilidade." (o site cita vaga para pessoas com deficiência)
  - **Diversas especialidades** — "Atendimento multidisciplinar em um mesmo endereço."
- **Movimento:** fotos reveladas por máscara, diferenciais com linha que se desenha.

## 05 — Equipe e especialidades (sand-200) · âncora `#clinica`

- **Composição:** à esquerda, bloco do responsável técnico: retrato do Dr. Fernando (foto do site, se aprovado o uso; senão, só texto), "Dr. Fernando J. dos Santos · Fundador e responsável técnico · CRO-SC 3761". À direita, as 12 especialidades em duas colunas tipográficas (Newsreader 22–26 px), separadas por linhas finas, sem ícones.
- **Título *(rascunho)*:** "Especialidades que se complementam."
- **Texto *(rascunho)*:** "A clínica reúne diferentes áreas da odontologia em um mesmo endereço, o que permite discutir cada caso de forma integrada entre as especialidades."
- **Especialidades:** Cirurgia · Clínica geral · Dentística · DTM · Endodontia · Harmonização orofacial · Implantodontia · Odontopediatria · Ortodontia · Periodontia · Prótese · Radiologia.
- Sem nomes de outros dentistas, sem currículos, sem número de profissionais (atualidade a confirmar).

## 06 — História (ivory-50)

- **Composição:** linha do tempo horizontal no desktop (vertical no celular), fio dourado contínuo que se desenha na rolagem, três marcos: **2002** fundação · **2020** Santa Mônica · **Hoje** estrutura atual. Ao lado, foto da fachada.
- **Título:** "Uma história de cuidado que começou em 2002."
- **Texto:** o texto do briefing, na íntegra (três parágrafos).

## 07 — Localização (ivory-100) · âncora `#contato`

- **Composição:** mapa à direita (7 col.) em moldura reta com fachada clicável "Ver mapa" (carrega o iframe ao tocar); à esquerda, endereço em Newsreader grande, telefone, horário em tabela simples, botões "Abrir rota no Google Maps" (`map_open`) e "Ligar" (`phone_click`).
- **Título:** "Estamos em Santa Mônica, Florianópolis."
- **Dados:** Rua Neri Cardoso Bitencourt, 328 · Santa Mônica — Florianópolis/SC · CEP 88035-100 · (48) 3223-4100 · Segunda a sexta-feira, das 8h30 às 20h.

## 08 — FAQ (sand-200)

- Acordeão nativo, sete perguntas e respostas **exatamente** como no briefing. Duas colunas no desktop (título + texto curto à esquerda, perguntas à direita).
- Título *(rascunho)*: "Perguntas frequentes."

## 09 — CTA final (navy-950)

- **Composição:** tela ampla, título grande centralizado, linha dourada, botão primário; fundo navy-950 sólido; a foto da recepção entra como faixa recortada separada do bloco de texto (texto nunca sobre foto).
- **Título:** "Seu próximo passo começa com uma conversa."
- **Texto:** "Conheça nossa estrutura e descubra as possibilidades de tratamento para o seu sorriso."
- **Botão:** "Agendar minha avaliação" (`schedule_click_section`/`cta_final`). Telefone em texto abaixo.

## Mapa de imagens (slots)

| Slot | Arquivo de origem | Origem |
|---|---|---|
| `hero` | sala de espera 2023 (`...19.49.32-6.jpeg`) | acervo da clínica |
| `implantes` | centro cirúrgico vazio (`...10.50.34-3.jpeg`) | acervo |
| `invisalign` | consultório 1 (`...10.44.17-2-1.jpeg` ou `...10.44.16-3.jpeg`) | acervo |
| `estrutura-1..5` | sala de espera (`...19.49.33.jpeg`), recepção (`...10.57.26-1-1.jpeg`), centro cirúrgico (`...10.50.34-1-1.jpeg`), consultório 2 (`...10.45.43-3-1.jpeg`), fachada (`...11.03.24-1.jpeg`) | acervo |
| `rt` | retrato do Dr. Fernando | acervo (uso a autorizar) |
| `historia` | fachada noturna (`...11.03.22-2.jpeg`) | acervo |
| `cta-final` | recepção (`...10.57.25-2.jpeg`) | acervo |
| `og-image` | composição hero + logo | gerada a partir do acervo |

Alternativa (se o usuário escolher): slots `hero`, `implantes` e `invisalign` com imagens ilustrativas de banco gratuito (Unsplash/Pexels, licença verificada), selo "imagem ilustrativa" visível, sem pessoas apresentadas como equipe.
