import { Specialty, Testimonial, FAQItem, Benefit, Step } from '../types';

export const PSYCHOLOGIST_INFO = {
  name: "Dra. Helena Vance",
  crp: "CRP 06/184920",
  title: "Psicóloga Clínica & Psicoterapeuta Humanizada",
  specialization: "Especialista em Ansiedade, Neuropsicologia e Terapia Cognitivo-Comportamental (TCC)",
  education: [
    "Graduação em Psicologia pela USP",
    "Pós-Graduação em Neuropsicologia e TCC",
    "Membro da Associação Brasileira de Terapia Cognitiva",
    "+10 anos de experiência e +2.500 atendimentos"
  ],
  bio: "Sua jornada de transformação começa em um espaço seguro de escuta sem julgamentos. Ofereço suporte científico e humano para você conquistar clareza, equilíbrio e liberdade emocional.",
  quote: "Autoconhecimento é o caminho mais corajoso para a sua liberdade.",
  phone: "(11) 99842-7710",
  whatsappUrl: "https://wa.me/5511998427710?text=Ol%C3%A1%2C%20Dra.%20Helena!%20Gostaria%20de%20informa%C3%A7%C3%B5es%20sobre%20agendamento%20de%20consulta.",
  email: "contato@helenavancepsicologia.com.br",
  address: "Av. Brigadeiro Faria Lima, 3477 - 12º Andar, Itaim Bibi, São Paulo - SP",
  zipCode: "04538-133",
  hours: "Segunda a Sexta: 08h às 20h | Sábado: 08h às 13h",
  videoUrl: "https://ik.imagekit.io/qujefgkmk/Psychologist_in_modern_office_202608031901.mp4"
};

export const SPECIALTIES: Specialty[] = [
  {
    id: "ansiedade",
    title: "Ansiedade & Pânico",
    subtitle: "Retome o controle da sua mente",
    iconName: "Brain",
    description: "Tratamento direcionado para alívio de crises de pânico, ansiedade e controle de preocupações com TCC.",
    details: [
      "Manejo de sintomas físicos e mentais da ansiedade",
      "Estratégias de respiração e autorregulação imediata",
      "Reestruturação de pensamentos ansiosos",
      "Superação de medos e ansiedade social"
    ],
    recommendedFor: ["Ataques de pânico ou aperto no peito", "Pensamentos acelerados e insônia", "Preocupação constante com o futuro"]
  },
  {
    id: "depressao-burnout",
    title: "Depressão & Burnout",
    subtitle: "Recupere sua energia e vitalidade",
    iconName: "Sun",
    description: "Acompanhamento focado em superar o esgotamento profundo, resgatando o entusiasmo e o sentido de vida.",
    details: [
      "Processamento do estresse e sobrecarga profissional",
      "Resgate do prazer e motivação diária",
      "Construção de limites saudáveis no trabalho",
      "Reativação comportamental com leveza"
    ],
    recommendedFor: ["Cansaço extremo e desmotivação", "Sensação de vazio ou desânimo", "Esgotamento corporativo"]
  },
  {
    id: "autoestima",
    title: "Autoestima & Autoconhecimento",
    subtitle: "Fortaleça sua autoconfiança",
    iconName: "Heart",
    description: "Desenvolva uma relação mais amorosa consigo mesmo, superando a autocrítica e a necessidade de aprovação.",
    details: [
      "Fortalecimento da autoconfiança e autoaceitação",
      "Superação do perfeccionismo e síndrome da impostora",
      "Desconstrução de crenças limitantes",
      "Prática de autocompaixão no dia a dia"
    ],
    recommendedFor: ["Dificuldade para dizer 'não'", "Sentimento constante de insuficiência", "Busca excessiva por validação"]
  },
  {
    id: "relacionamentos",
    title: "Relacionamentos & Vínculos",
    subtitle: "Construa conexões saudáveis",
    iconName: "Users",
    description: "Estratégias para superar a dependência emocional, estabelecer limites e criar relacionamentos maduros.",
    details: [
      "Manejo de dependência emocional e ciúmes",
      "Comunicação assertiva e limites claros",
      "Elaboração de términos e recomeços afetivos",
      "Identificação de padrões repetitivos"
    ],
    recommendedFor: ["Relações desgastantes ou tóxicas", "Medo de rejeição ou abandono", "Dificuldade de expressar necessidades"]
  },
  {
    id: "transicoes",
    title: "Transições de Vida & Luto",
    subtitle: "Suporte para momentos de mudança",
    iconName: "Compass",
    description: "Acolhimento para atravessar momentos de perda, términos, mudanças de carreira ou novas fases da vida.",
    details: [
      "Processamento saudável do luto",
      "Suporte em mudanças profissionais e pessoais",
      "Adaptação a novos ciclos de vida",
      "Ressignificação da sua trajetória"
    ],
    recommendedFor: ["Processos de término e perda", "Mudanças bruscas na carreira", "Sensação de incerteza quanto ao futuro"]
  },
  {
    id: "desenvolvimento",
    title: "Inteligência Emocional",
    subtitle: "Performance com saúde mental",
    iconName: "Sparkles",
    description: "Orientação para executivos e profissionais que buscam alta performance alinhada ao bem-estar integral.",
    details: [
      "Gestão do estresse em cargos de liderança",
      "Tomada de decisão sob pressão com clareza",
      "Desenvolvimento de liderança consciente",
      "Equilíbrio entre vida pessoal e trabalho"
    ],
    recommendedFor: ["Líderes e executivos sob alta pressão", "Dificuldade em desligar do trabalho", "Desafios em tomar decisões complexas"]
  }
];

export const STEPS: Step[] = [
  {
    number: "01",
    title: "Primeiro Contato",
    subtitle: "Agendamento rápido",
    description: "Contato via WhatsApp para tirar dúvidas e definir formato e horário.",
    duration: "10 min"
  },
  {
    number: "02",
    title: "Consulta Inicial",
    subtitle: "Acolhimento da sua demanda",
    description: "Mapeamento das suas necessidades e definição dos objetivos da terapia.",
    duration: "50 min"
  },
  {
    number: "03",
    title: "Plano Terapêutico",
    subtitle: "Trabalho direcionado",
    description: "Sessões estruturadas com técnicas validadas para resultados reais.",
    duration: "Semanal"
  },
  {
    number: "04",
    title: "Evolução e Autonomia",
    subtitle: "Resultados duradouros",
    description: "Fortalecimento contínuo da sua capacidade de lidar com desafios.",
    duration: "Contínuo"
  }
];

export const BENEFITS: Benefit[] = [
  {
    id: "1",
    title: "Clareza e Alívio Emocional",
    description: "Compreenda a raiz das suas emoções e reduza a ansiedade no dia a dia.",
    iconName: "Feather"
  },
  {
    id: "2",
    title: "Espaço 100% Seguro e Sigiloso",
    description: "Liberdade total sob o rigoroso código de ética profissional do CRP.",
    iconName: "ShieldCheck"
  },
  {
    id: "3",
    title: "Ferramentas Práticas",
    description: "Técnicas validadas pela ciência para aplicar na sua rotina e decisões.",
    iconName: "CheckCircle2"
  },
  {
    id: "4",
    title: "Relações Mais Saudáveis",
    description: "Comunicação assertiva, limites claros e conexões interpessoais maduras.",
    iconName: "HeartHandshake"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    author: "M. S., 34 anos",
    modality: "Atendimento Online",
    timeInTherapy: "8 meses de acompanhamento",
    quote: "A acolhida humana e o método da Dra. Helena me devolveram a paz. Hoje vivo sem o medo constante das crises de ansiedade.",
    tags: ["Ansiedade", "Terapia Online"],
    rating: 5
  },
  {
    id: "2",
    author: "R. A., 42 anos",
    modality: "Atendimento Presencial",
    timeInTherapy: "1 ano de acompanhamento",
    quote: "A TCC me ajudou a superar um Burnout grave e a redefinir minhas prioridades profissionais. Uma profissional extraordinária.",
    tags: ["Burnout", "Presencial SP"],
    rating: 5
  },
  {
    id: "3",
    author: "C. F., 29 anos",
    modality: "Atendimento Online",
    timeInTherapy: "6 meses de acompanhamento",
    quote: "Mudei completamente minha forma de me enxergar e construí uma autoestima real. Sou imensamente grata pela jornada.",
    tags: ["Autoestima", "Relacionamentos"],
    rating: 5
  },
  {
    id: "4",
    author: "L. G., 48 anos",
    modality: "Atendimento Presencial",
    timeInTherapy: "10 meses de acompanhamento",
    quote: "Ter a Dra. Helena ao meu lado durante o processo de luto foi o divisor de águas para recompor minha vida com serenidade.",
    tags: ["Luto", "Transição de Vida"],
    rating: 5
  }
];

export const FAQS: FAQItem[] = [
  {
    id: "faq-1",
    question: "Como funciona a primeira consulta de psicologia?",
    answer: "A primeira sessão é dedicada ao acolhimento e escuta atenta da sua história. É o momento de entender o que o trouxe à terapia, tirar todas as suas dúvidas sobre a metodologia, alinhar expectativas e estabelecer os primeiros objetivos do seu plano terapêutico.",
    category: "Geral"
  },
  {
    id: "faq-2",
    question: "Qual a diferença entre o atendimento presencial e o atendimento online?",
    answer: "Ambas as modalidades oferecem a mesma eficácia científica, qualidade técnica e rigoroso sigilo ético estipulado pelo CFP (Conselho Federal de Psicologia). A modalidade online ocorre via videochamada criptografada (Google Meet / plataforma segura), permitindo que você faça as sessões do conforto da sua casa. O presencial ocorre em nosso consultório em São Paulo no Itaim Bibi.",
    category: "Modalidades"
  },
  {
    id: "faq-3",
    question: "Vocês atendem por plano de saúde ou convênio?",
    answer: "Os atendimentos são realizados de forma particular para garantir tempo, dedicação e acompanhamento altamente personalizado sem restrições de tempo dos convênios. No entanto, fornecemos recibo e relatório detalhado para que você possa solicitar o reembolso integral ou parcial junto ao seu plano de saúde (a maioria dos convênios cobre consultas com psicólogo).",
    category: "Pagamento e Reembolso"
  },
  {
    id: "faq-4",
    question: "Quanto tempo dura cada sessão e qual é a frequência?",
    answer: "Cada sessão de psicoterapia tem duração de 50 minutos. A frequência recomendada para o início do processo é semanal, garantindo a consistência necessária para a evolução terapêutica. Conforme o alcance dos objetivos, o espaçamento das sessões pode ser reavaliado.",
    category: "Funcionamento"
  },
  {
    id: "faq-5",
    question: "Como é garantido o sigilo das consultas?",
    answer: "O sigilo é absoluto e protegido pelo Código de Ética Profissional do Psicólogo. Todas as informações compartilhadas, prontuários e registros são estritamente confidenciais. Na modalidade online, utilizamos salas virtuais com criptografia de ponta a ponta.",
    category: "Sigilo"
  },
  {
    id: "faq-6",
    question: "Como posso agendar minha consulta?",
    answer: "O agendamento é rápido e prático. Basta clicar no botão 'Agendar Consulta' em qualquer parte do site ou pelo WhatsApp direto. Nossa equipe responderá prontamente com os horários disponíveis.",
    category: "Agendamento"
  }
];
