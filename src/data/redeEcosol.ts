import type {
  RedeConnection,
  RedeNode,
  RedePillar,
  TerritorialDimensionCard,
} from "@/types/ecosol";

export const REDE_IF_ECOSOL_PILLARS: RedePillar[] = [
  {
    id: "pilar-ensino",
    codigo: "EIXO 01",
    titulo: "Ensino & Formação Crítica",
    descricao:
      "Incorporação da Economia Solidária, do cooperativismo autogestionário e da educação ambiental crítica nos currículos técnicos, de graduação e de pós-graduação da Rede Federal EPCT.",
    entregaveisAcademicos: [
      "Componentes curriculares em autogestão, agroecologia e gestão solidária",
      "Formação de estudantes pesquisadores vinculados a territórios rurais e urbanos",
      "Diálogo com programas de pós-graduação, como o PPDRGEA (IFPA — Campus Castanhal)",
    ],
    referenceIds: [
      "brasil-epct-2008",
      "rede-if-ecosol-2022",
      "ifpa-sicoopes-castanhal",
    ],
  },
  {
    id: "pilar-pesquisa",
    codigo: "EIXO 02",
    titulo: "Pesquisa Aplicada & Eventos Científicos",
    descricao:
      "Produção científica interdisciplinar sobre cadeias produtivas solidárias, marcos regulatórios (Lei nº 15.068/2024) e metodologias de avaliação socioeconômica territorial, articulada em eventos como o SICOOPES.",
    entregaveisAcademicos: [
      "Grupos de pesquisa certificados e redes interinstitucionais",
      "Simpósios internacionais e feiras de inovação social (SICOOPES / FECITIS)",
      "Cooperação acadêmica internacional (ex.: Universidad de Alicante e Le Mans Université)",
    ],
    referenceIds: [
      "ifpa-sicoopes-castanhal",
      "coraggio-2011",
      "brasil-lei-paul-singer-2024",
    ],
  },
  {
    id: "pilar-extensao",
    codigo: "EIXO 03",
    titulo: "Extensão Popular & Incubadoras",
    descricao:
      "Atuação contínua de núcleos e incubadoras tecnológicas junto a cooperativas, associações de trabalhadores, comunidades extrativistas e agricultores familiares em processo de organização coletiva.",
    entregaveisAcademicos: [
      "Assessoria técnica, contábil, jurídica e organizacional baseada em autogestão",
      "Apoio à formalização e ao acesso a compras públicas e mercados solidários",
      "Intercâmbio horizontal entre saberes tradicionais e conhecimento acadêmico",
    ],
    referenceIds: ["rede-if-ecosol-2022", "singer-2002", "mance-1999"],
  },
  {
    id: "pilar-ts",
    codigo: "EIXO 04",
    titulo: "Tecnologias Sociais & Inovação",
    descricao:
      "Co-construção de soluções sociotécnicas reaplicáveis, de baixo custo energético e ambientalmente sustentáveis, orientadas pela adequação sociotécnica formulada por Renato Dagnino.",
    entregaveisAcademicos: [
      "Adaptação de equipamentos produtivos para agroindústrias familiares e cooperativas",
      "Ferramentas digitais abertas para gestão solidária e comercialização em rede",
      "Protocolos abertos documentados para reaplicação entre campi da Rede Federal",
    ],
    referenceIds: ["dagnino-2014", "mance-2002"],
  },
];

export const REDE_GRAPH_NODES: RedeNode[] = [
  {
    id: "rede-central",
    sigla: "IF-EcoSol",
    titulo: "Rede IF-EcoSol (2022–Atual)",
    categoria: "nucleo",
    x: 260,
    y: 165,
    descricao:
      "Articulação nacional criada em 2022 na Rede Federal EPCT para integrar Institutos Federais e parceiros em torno da Economia Solidária.",
    baseTeorica:
      "Opera sob a lógica de redes de colaboração solidária (Mance) e da indissociabilidade ensino-pesquisa-extensão (Lei nº 11.892/2008).",
    referenceIds: ["rede-if-ecosol-2022", "brasil-epct-2008", "mance-1999"],
  },
  {
    id: "node-ensino",
    sigla: "ENSINO",
    titulo: "Ensino & Pós-Graduação",
    categoria: "eixo",
    x: 105,
    y: 72,
    descricao:
      "Formação técnica, tecnológica, de graduação e pós-graduação orientada ao trabalho associado e ao desenvolvimento territorial sustentável.",
    baseTeorica:
      "Articula saberes acadêmicos e práticas cooperativistas para superar a formação exclusivamente subordinada ao capital.",
    referenceIds: ["brasil-epct-2008", "coraggio-2011"],
  },
  {
    id: "node-pesquisa",
    sigla: "PESQUISA",
    titulo: "Pesquisa & Tecnologia Social",
    categoria: "eixo",
    x: 415,
    y: 72,
    descricao:
      "Desenvolvimento de metodologias participativas, adequação sociotécnica e estudos sobre políticas públicas (Senaes, Sinaes e Lei nº 15.068/2024).",
    baseTeorica:
      "Fundamentada na Tecnologia Social de Renato Dagnino e na sistematização conceitual de Paul Singer.",
    referenceIds: ["dagnino-2014", "singer-2002", "brasil-lei-paul-singer-2024"],
  },
  {
    id: "node-extensao",
    sigla: "EXTENSÃO",
    titulo: "Incubadoras & Núcleos",
    categoria: "eixo",
    x: 90,
    y: 252,
    descricao:
      "Incubação tecnológica de cooperativas e empreendimentos solidários com acompanhamento territorial contínuo.",
    baseTeorica:
      "Construção dialógica da autonomia gerencial e da democracia interna nos empreendimentos.",
    referenceIds: ["rede-if-ecosol-2022", "singer-2002"],
  },
  {
    id: "node-sicoopes",
    sigla: "SICOOPES",
    titulo: "SICOOPES · IFPA Castanhal",
    categoria: "evento",
    x: 430,
    y: 252,
    descricao:
      "Seminário Internacional de Desenvolvimento Rural Sustentável, Cooperativismo e Economia Solidária no IFPA — Campus Castanhal (PPDRGEA e FECITIS).",
    baseTeorica:
      "Espaço de convergência científica internacional entre pesquisadores brasileiros, movimentos sociais e universidades parceiras.",
    referenceIds: ["ifpa-sicoopes-castanhal", "onu-ess-2023"],
  },
  {
    id: "node-territorios",
    sigla: "EES",
    titulo: "Empreendimentos & Territórios",
    categoria: "territorio",
    x: 260,
    y: 300,
    descricao:
      "Cooperativas agroextrativistas, associações de catadores, grupos artesanais, bancos comunitários e coletivos autogestionários.",
    baseTeorica:
      "Sujeitos históricos da economia solidária e destinatários da Política Nacional instituída pela Lei nº 15.068/2024.",
    referenceIds: [
      "brasil-dia-ecosol-2019",
      "brasil-lei-paul-singer-2024",
      "coraggio-2011",
    ],
  },
];

export const REDE_GRAPH_CONNECTIONS: RedeConnection[] = [
  { from: "rede-central", to: "node-ensino", rotuloFluxo: "Curricularização" },
  {
    from: "rede-central",
    to: "node-pesquisa",
    rotuloFluxo: "Tecnologia Social",
  },
  { from: "rede-central", to: "node-extensao", rotuloFluxo: "Incubação" },
  {
    from: "rede-central",
    to: "node-sicoopes",
    rotuloFluxo: "Intercâmbio Científico",
  },
  {
    from: "node-extensao",
    to: "node-territorios",
    rotuloFluxo: "Assessoria Dialógica",
  },
  {
    from: "node-sicoopes",
    to: "node-territorios",
    rotuloFluxo: "Saberes & Práticas",
  },
  { from: "node-pesquisa", to: "node-sicoopes", rotuloFluxo: "Publicações" },
  {
    from: "node-ensino",
    to: "node-extensao",
    rotuloFluxo: "Bolsistas & Vivência",
  },
];

export const TERRITORIAL_DIMENSIONS: TerritorialDimensionCard[] = [
  {
    id: "dim-incubacao",
    codigo: "FRENTE I",
    frente: "Incubação Tecnológica & Autogestão",
    titulo: "Núcleos e Incubadoras da Rede EPCT",
    descricao:
      "Acompanhamento metodológico dialógico em gestão democrática, contabilidade solidária, enquadramento na Lei nº 15.068/2024 e acesso a mercados institucionais (PAA e PNAE).",
    baseDocumental: "Lei nº 11.892/2008 · Rede IF-EcoSol (2022)",
    referenceIds: ["brasil-epct-2008", "rede-if-ecosol-2022"],
  },
  {
    id: "dim-ciencia-amazonia",
    codigo: "FRENTE II",
    frente: "Cooperação Científica Internacional",
    titulo: "SICOOPES, Pós-Graduação e Inovação Social",
    descricao:
      "Articulação entre programas stricto sensu (como o PPDRGEA no IFPA — Campus Castanhal), feiras de tecnologia social (FECITIS) e redes internacionais de pesquisa em ESS.",
    baseDocumental: "IFPA Castanhal · Resolução ONU A/RES/77/281",
    referenceIds: ["ifpa-sicoopes-castanhal", "onu-ess-2023"],
  },
  {
    id: "dim-observatorio",
    codigo: "FRENTE III",
    frente: "Mapeamento & Memória Documental",
    titulo: "Integração com SIES / Cadsol e Sinaes",
    descricao:
      "Produção de diagnósticos socioeconômicos verificados nos territórios de abrangência dos campi, subsidiando conselhos municipais, estaduais e o Sistema Nacional (Sinaes).",
    baseDocumental: "SENAES (2003) · Lei nº 15.068/2024",
    referenceIds: ["brasil-senaes-2003", "brasil-lei-paul-singer-2024"],
  },
];
