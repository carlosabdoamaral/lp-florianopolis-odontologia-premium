/**
 * Todo o conteúdo visível da página. Fonte dos fatos: docs/01-pesquisa-empresa.md
 * e briefing do projeto. Não acrescentar fatos sem fonte (ver docs/03, parte B).
 */

export const clinica = {
  nome: 'Florianópolis Odontologia Premium',
  endereco: {
    rua: 'Rua Neri Cardoso Bitencourt, 328',
    bairro: 'Santa Mônica',
    cidade: 'Florianópolis',
    uf: 'SC',
    cep: '88035-100',
  },
  telefone: { exibicao: '(48) 3223-4100', e164: '+554832234100' },
  whatsapp: { numero: '5548999984100', exibicao: '(48) 99998-4100' },
  horario: { dias: 'Segunda a sexta-feira', texto: 'das 8h30 às 20h', abre: '08:30', fecha: '20:00' },
  instagram: { url: 'https://www.instagram.com/florianopolisodontologia/', usuario: '@florianopolisodontologia' },
  responsavelTecnico: { nome: 'Dr. Fernando J. dos Santos', titulo: 'Cirurgião-dentista', cro: 'CRO-SC 3761' },
  /** Inscrição da clínica (EPAO) no CRO-SC: pendente, exigida na versão oficial. */
  inscricaoClinicaCRO: null as string | null,
} as const;

/** Mensagens pré-preenchidas do WhatsApp por contexto (mesmo número). */
export const mensagens = {
  geral: 'Olá, quero agendar uma avaliação',
  implantes: 'Olá, quero agendar uma avaliação para implantes',
  invisalign: 'Olá, quero conhecer o Invisalign',
} as const;

export const nav = [
  { href: '#implantes', label: 'Implantes' },
  { href: '#invisalign', label: 'Invisalign' },
  { href: '#estrutura', label: 'Estrutura' },
  { href: '#clinica', label: 'Clínica' },
  { href: '#contato', label: 'Contato' },
] as const;

export const seo = {
  title: 'Implantes e Invisalign em Santa Mônica | Florianópolis Odontologia Premium',
  description:
    'Clínica odontológica em Santa Mônica, Florianópolis, desde 2002. Centro cirúrgico próprio, mais de 180 m² e diversas especialidades. Agende sua avaliação pelo WhatsApp.',
} as const;

export const hero = {
  titulo: { antes: 'Implantes e Invisalign em ', destaque: 'Santa Mônica', depois: '.' },
  apoio:
    'Clínica em Florianópolis desde 2002, com centro cirúrgico próprio e uma estrutura completa para cuidar do seu sorriso.',
  ctaPrimario: 'Agendar avaliação',
  ctaSecundario: 'Ligar para a clínica',
  destaques: [
    { valor: '2002', rotulo: 'Atendimento desde' },
    { valor: 'Próprio', rotulo: 'Centro cirúrgico' },
    { valor: '180 m²+', rotulo: 'Estrutura' },
  ],
} as const;

export const implantes = {
  numero: '01',
  rotulo: 'Implantodontia',
  titulo: 'Recupere a confiança em cada sorriso.',
  texto:
    'O tratamento com implantes começa por uma avaliação cuidadosa da sua saúde bucal. A partir dela, o profissional explica as possibilidades indicadas para o seu caso e planeja cada etapa com você.',
  topicos: [
    { titulo: 'Avaliação individualizada', texto: 'Exame clínico e, quando indicado, de imagem, para entender cada caso.' },
    { titulo: 'Planejamento do tratamento', texto: 'Etapas, prazos e cuidados explicados antes de começar.' },
    { titulo: 'Estrutura cirúrgica própria', texto: 'Procedimentos realizados no centro cirúrgico da própria clínica, conforme indicação profissional.' },
    { titulo: 'Integração entre especialidades', texto: 'Implantodontia, prótese, periodontia e cirurgia no mesmo endereço.' },
  ],
  cta: 'Agendar avaliação para implantes',
} as const;

export const invisalign = {
  numero: '02',
  rotulo: 'Invisalign',
  titulo: 'Um novo caminho para transformar seu sorriso.',
  texto:
    'O Invisalign é um sistema de alinhadores transparentes e removíveis usado em tratamentos ortodônticos. Na clínica, o atendimento acontece em um consultório dedicado à estética dental e ao Invisalign.',
  pontos: [
    { titulo: 'Alinhadores transparentes', texto: 'Tecnologia de alinhadores removíveis, feitos sob medida.' },
    { titulo: 'Planejamento individualizado', texto: 'O plano ortodôntico parte da avaliação de cada paciente.' },
    { titulo: 'Acompanhamento profissional', texto: 'Consultas de acompanhamento durante todo o tratamento.' },
    { titulo: 'Indicação após avaliação', texto: 'O profissional avalia se os alinhadores são adequados ao seu caso.' },
  ],
  cta: 'Quero conhecer o Invisalign',
} as const;

export const estrutura = {
  numero: '03',
  rotulo: 'Estrutura',
  titulo: 'Uma estrutura completa para cuidar de você.',
  diferenciais: [
    { titulo: 'Centro cirúrgico próprio', texto: 'Estrutura própria para procedimentos cirúrgicos, como cirurgias e implantes, conforme indicação profissional.' },
    { titulo: 'Mais de 180 m²', texto: 'Ambientes planejados para atendimento odontológico e integração de especialidades.' },
    { titulo: 'Estacionamento próprio', texto: 'Mais comodidade para quem visita a clínica.' },
    { titulo: 'Acessibilidade', texto: 'Estrutura com recursos de acessibilidade, incluindo vaga para pessoas com deficiência.' },
    { titulo: 'Diversas especialidades', texto: 'Atendimento multidisciplinar em um mesmo endereço.' },
  ],
} as const;

export const especialidades = {
  numero: '04',
  rotulo: 'Clínica',
  titulo: 'Especialidades que se complementam.',
  texto:
    'A clínica reúne diferentes áreas da odontologia em um mesmo endereço, o que permite discutir cada caso de forma integrada entre as especialidades.',
  lista: [
    'Cirurgia', 'Clínica geral', 'Dentística', 'DTM', 'Endodontia', 'Harmonização orofacial',
    'Implantodontia', 'Odontopediatria', 'Ortodontia', 'Periodontia', 'Prótese', 'Radiologia',
  ],
  /** Pendência de compliance (Código de Ética Odontológica, art. 43 §2º). */
  notaProfissionais: 'Profissionais e especialidades registradas no CRO-SC: lista a ser informada pela clínica.',
  rt: { papel: 'Fundador e responsável técnico' },
} as const;

export const historia = {
  numero: '05',
  rotulo: 'História',
  titulo: 'Uma história de cuidado que começou em 2002.',
  paragrafos: [
    'A trajetória da Florianópolis Odontologia Premium começou em 20 de março de 2002, quando o Dr. Fernando J. dos Santos fundou o Centro Odontológico San Raphael.',
    'Em outubro de 2020, a clínica iniciou uma nova etapa, transferindo suas atividades do Centro para o bairro Santa Mônica e adotando sua identidade atual.',
    'Uma história construída ao longo dos anos, acompanhando a evolução da odontologia e ampliando sua estrutura de atendimento.',
  ],
  marcos: [
    { ano: '2002', texto: 'Fundação do Centro Odontológico San Raphael, no Centro de Florianópolis.' },
    { ano: '2020', texto: 'Mudança para Santa Mônica e adoção da identidade atual.' },
    { ano: 'Hoje', texto: 'Mais de 180 m², centro cirúrgico próprio e diversas especialidades.' },
  ],
} as const;

export const localizacao = {
  numero: '06',
  rotulo: 'Contato',
  titulo: 'Estamos em Santa Mônica, Florianópolis.',
  ctaRota: 'Abrir rota no Google Maps',
  ctaMapa: 'Ver mapa',
} as const;

export const faq = {
  titulo: 'Perguntas frequentes.',
  itens: [
    {
      p: 'Como funciona a avaliação inicial?',
      r: 'A avaliação permite que o profissional conheça as necessidades do paciente e indique as possibilidades de tratamento adequadas a cada caso. Valores e condições devem ser confirmados diretamente com a clínica.',
    },
    { p: 'A clínica realiza implantes dentários?', r: 'Sim. A implantodontia está entre as especialidades oferecidas pela clínica.' },
    { p: 'A clínica trabalha com Invisalign?', r: 'Sim. A clínica oferece tratamentos com Invisalign. A indicação depende de avaliação profissional.' },
    {
      p: 'A clínica possui centro cirúrgico?',
      r: 'Sim. A estrutura conta com centro cirúrgico próprio. A indicação de cada procedimento depende de avaliação profissional.',
    },
    { p: 'Onde fica a clínica?', r: 'Rua Neri Cardoso Bitencourt, 328, Santa Mônica, Florianópolis/SC.' },
    { p: 'Qual é o horário de atendimento?', r: 'Segunda a sexta-feira, das 8h30 às 20h.' },
    {
      p: 'Como posso agendar uma avaliação?',
      r: 'Entre em contato pelo WhatsApp ou telefone para verificar disponibilidade e condições de atendimento.',
    },
  ],
} as const;

export const ctaFinal = {
  titulo: 'Seu próximo passo começa com uma conversa.',
  texto: 'Conheça nossa estrutura e descubra as possibilidades de tratamento para o seu sorriso.',
  cta: 'Agendar minha avaliação',
} as const;

export const rodape = {
  avisos: [
    'As informações desta página têm caráter informativo e não substituem a avaliação profissional. A indicação de cada tratamento depende de avaliação clínica.',
    'Invisalign é marca registrada da Align Technology, Inc.',
  ],
  /** Remover na versão oficial. */
  avisoDemo:
    'Demonstração não oficial desenvolvida por Carlos Amaral, Engenheiro de Software, para apresentação à clínica. Fotos do acervo do site institucional; uso sujeito a autorização.',
} as const;
