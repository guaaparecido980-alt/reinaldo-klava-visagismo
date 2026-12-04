/**
 * Todos os dados do site moram aqui.
 *
 * Regra do projeto: só entra o que foi confirmado. Fonte de cada informação:
 * - Nome completo "Reinaldo Klava": informado pelo responsável pelo projeto (04/12/2026).
 * - Barbeiro e visagista, "Visagismo Masculino · 10 anos", foto oficial, pacotes de
 *   visagismo e valores: site da Barbearia Clube (barbeariaclube.com.br), dez/2026.
 * - Endereço, telefone, horário, Instagram e agenda on-line: dados estruturados do
 *   mesmo site da Barbearia Clube.
 *
 * - WhatsApp pessoal (41) 99511-8958 e autorização de uso das fotos: confirmados pelo responsável (04/12/2026).
 *
 * Campos `null` ainda não foram confirmados: o componente correspondente não aparece.
 */

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://reinaldo-klava-visagismo.vercel.app").replace(/\/$/, "");

export const pessoa = {
  nome: "Reinaldo Klava",
  primeiroNome: "Reinaldo",
  funcao: "Visagista e barbeiro",
  anosVisagismo: 10,
  /** PENDENTE: Instagram pessoal do Reinaldo (ex.: "https://www.instagram.com/usuario"). */
  instagram: null as string | null,
  /** WhatsApp pessoal, só dígitos com DDI. Confirmado pelo responsável pelo projeto em 04/12/2026. */
  whatsapp: "5541995118958" as string | null,
};

export const clube = {
  nome: "Barbearia Clube",
  desde: 2007,
  site: "https://www.barbeariaclube.com.br",
  instagram: "https://www.instagram.com/barbeariaclube",
  agendaOnline: "https://barberosagenda.com.br/barbeariaclube",
  telefone: "+554130149413",
  telefoneTexto: "(41) 3014-9413",
  whatsapp: "554130149413",
  endereco: { rua: "Rua Jacarezinho, 21", bairro: "Mercês", cidade: "Curitiba", uf: "PR" },
  geo: { lat: -25.4284, lng: -49.2733 },
  mapa: "https://www.google.com/maps/search/?api=1&query=Barbearia+Clube+Rua+Jacarezinho+21+Merc%C3%AAs+Curitiba",
  horarios: [
    { dias: "Segunda", abre: "13:00", fecha: "19:00", schema: ["Monday"] },
    { dias: "Terça a sexta", abre: "09:00", fecha: "19:00", schema: ["Tuesday", "Wednesday", "Thursday", "Friday"] },
    { dias: "Sábado", abre: "09:00", fecha: "17:00", schema: ["Saturday"] },
  ],
};

const numeroWhats = pessoa.whatsapp ?? clube.whatsapp;
export const linkWhats = (texto = "Olá! Vim pelo site do Reinaldo Klava e quero agendar um atendimento de visagismo com ele.") =>
  `https://wa.me/${numeroWhats}?text=${encodeURIComponent(texto)}`;

export type Servico = {
  id: string;
  nome: string;
  resumo: string;
  inclui: string[];
  valor: number;
  mensagem: string;
};

/** Pacotes de visagismo divulgados pela Barbearia Clube, com o Reinaldo entre os visagistas. */
export const servicos: Servico[] = [
  {
    id: "corte-visagismo",
    nome: "Corte visagismo",
    resumo:
      "O corte pensado a partir do seu rosto. O formato facial é analisado antes da tesoura, e o resultado é um corte que valoriza os seus traços.",
    inclui: [
      "Análise do formato facial",
      "Corte personalizado",
      "Acabamento",
      "Dicas de manutenção em casa",
      "Produtos profissionais inclusos",
    ],
    valor: 499,
    mensagem: "Olá! Vim pelo site do Reinaldo Klava e quero agendar o Corte Visagismo com ele.",
  },
  {
    id: "visagismo-premium",
    nome: "Visagismo premium",
    resumo:
      "A consultoria completa: imagem, estilo e personalidade analisados em conjunto, com corte, barba e um dossiê do seu visual para você manter no dia a dia.",
    inclui: [
      "Consultoria de imagem completa",
      "Análise de estilo e personalidade",
      "Corte visagista exclusivo",
      "Design de barba personalizado",
      "Dossiê completo do seu visual",
      "Recomendação de produtos",
      "Acompanhamento pós-atendimento",
    ],
    valor: 1500,
    mensagem: "Olá! Vim pelo site do Reinaldo Klava e quero agendar a consultoria Visagismo Premium com ele.",
  },
];

/**
 * Etapas da consultoria completa, na ordem em que os itens do pacote acontecem.
 * São as entregas confirmadas do pacote Visagismo Premium, organizadas em sequência.
 */
export const etapas = [
  { titulo: "Conversa", texto: "Rotina, profissão, como você usa o cabelo hoje e o que quer comunicar com a sua imagem." },
  { titulo: "Leitura do rosto e do estilo", texto: "Formato facial, proporções e personalidade analisados em conjunto, antes de qualquer decisão." },
  { titulo: "Corte e barba", texto: "O corte visagista e o desenho da barba executados a partir dessa leitura." },
  { titulo: "Dossiê do visual", texto: "Um registro do seu visual e dos produtos recomendados, para você repetir o resultado." },
  { titulo: "Acompanhamento", texto: "Depois do atendimento, o acompanhamento para ajustar o que for preciso." },
];

/**
 * Formatos de rosto: referências gerais de visagismo (não são resultados de clientes).
 * O desenho de cada um está em components/FormatosRosto.tsx.
 */
export const formatos = [
  { id: "oval", nome: "Oval", texto: "Proporções equilibradas entre testa, maçãs e queixo. Aceita muitas propostas; o cuidado é não esconder o que já funciona." },
  { id: "redondo", nome: "Redondo", texto: "Largura e altura parecidas, contornos suaves. Volume no alto e laterais mais baixas ajudam a alongar." },
  { id: "quadrado", nome: "Quadrado", texto: "Mandíbula marcada e testa larga. Dá para assumir a força do desenho ou suavizar os ângulos com textura." },
  { id: "retangular", nome: "Retangular", texto: "Rosto mais longo que largo, com laterais retas. Evitar altura excessiva no topo costuma equilibrar." },
  { id: "coracao", nome: "Coração", texto: "Testa mais larga e queixo afinado. A barba pode dar peso à parte de baixo do rosto." },
  { id: "losango", nome: "Losango", texto: "Maçãs do rosto em destaque, testa e queixo mais estreitos. Volume controlado nas laterais valoriza o desenho." },
] as const;

export type Angulo = "frente" | "tres-quartos" | "perfil" | "nuca";
/** Cada cliente aparece uma vez só e com os ângulos que existem nas fotos. */
export const portfolio: { id: string; legenda: string; angulos: Angulo[]; alt: Partial<Record<Angulo, string>> }[] = [
  {
    id: "p3",
    legenda: "Comprimento penteado para trás e barba encorpada",
    angulos: ["frente", "perfil", "nuca"],
    alt: {
      frente: "Cliente de frente com cabelo comprido penteado para trás e barba encorpada",
      perfil: "Perfil do mesmo cliente com o cabelo penteado para trás e a linha da barba",
      nuca: "Nuca do mesmo cliente com o comprimento acompanhando o formato da cabeça",
    },
  },
  {
    id: "p5",
    legenda: "Penteado para trás com volume e barba desenhada",
    angulos: ["tres-quartos", "perfil"],
    alt: {
      "tres-quartos": "Cliente sorrindo, em três quartos, com cabelo penteado para trás e barba desenhada",
      perfil: "Perfil do mesmo cliente mostrando o volume do penteado e o contorno da barba",
    },
  },
  {
    id: "p2",
    legenda: "Cachos preservados, volume no topo e laterais controladas",
    angulos: ["frente", "perfil", "nuca"],
    alt: {
      frente: "Cliente de cabelo cacheado de frente, com volume no topo e barba curta",
      perfil: "Perfil do cliente cacheado mostrando as laterais mais curtas",
      nuca: "Nuca do cliente cacheado com os cachos definidos",
    },
  },
  {
    id: "p6",
    legenda: "Comprimento médio com movimento, sem degradê marcado",
    angulos: ["frente", "perfil", "nuca"],
    alt: {
      frente: "Cliente de frente com cabelo de comprimento médio penteado para trás",
      perfil: "Perfil do mesmo cliente mostrando o movimento do cabelo",
      nuca: "Nuca do mesmo cliente com o comprimento acompanhando o formato da cabeça",
    },
  },
];

export const perguntas = [
  {
    p: "O que é visagismo masculino?",
    r: "É o estudo da imagem a partir do rosto. Formato facial, proporções, traços, estilo de vida e personalidade são considerados juntos para definir corte, barba e acabamento. O objetivo não é seguir tendência, e sim chegar a um visual que faça sentido na pessoa.",
  },
  {
    p: "Qual a diferença entre um corte comum e um corte visagista?",
    r: "No corte comum, o ponto de partida costuma ser uma referência ou um estilo pronto. No corte visagista, o ponto de partida é você: o formato do rosto é analisado antes, e o corte é desenhado para valorizar os seus traços.",
  },
  {
    p: "Preciso saber qual é o formato do meu rosto antes de ir?",
    r: "Não. A leitura do rosto faz parte do atendimento. Se quiser, leve fotos de visuais que você já usou ou de que gosta: elas ajudam na conversa.",
  },
  {
    p: "O visagismo também vale para a barba?",
    r: "Sim. O desenho da barba muda a proporção do rosto tanto quanto o cabelo. Na consultoria completa, o design de barba personalizado faz parte do pacote.",
  },
  {
    p: "Qual a diferença entre o Corte Visagismo e o Visagismo Premium?",
    r: "O Corte Visagismo concentra a análise do formato facial no corte. O Visagismo Premium é a consultoria completa: imagem, estilo e personalidade, corte, barba, dossiê do visual, recomendação de produtos e acompanhamento depois do atendimento.",
  },
  {
    p: "Onde o Reinaldo atende?",
    r: "Na Barbearia Clube, na Rua Jacarezinho, 21, no bairro Mercês, em Curitiba. O agendamento pode ser feito pelo WhatsApp ou pela agenda on-line da barbearia.",
  },
];

export const navegacao = [
  { href: "#visagismo", nome: "Visagismo" },
  { href: "#formatos", nome: "Formatos de rosto" },
  { href: "#servicos", nome: "Atendimentos" },
  { href: "#portfolio", nome: "Portfólio" },
  { href: "#sobre", nome: "Sobre" },
  { href: "#perguntas", nome: "Perguntas" },
];
