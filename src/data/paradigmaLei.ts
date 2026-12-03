import type {
  LegalArchitecturePillar,
  ParadigmComparisonAxis,
  SolidarityCircuitStage,
} from "@/types/ecosol";

export const PARADIGM_AXES: ParadigmComparisonAxis[] = [
  {
    id: "eixo-governanca",
    codigo: "DIMENSÃO 01",
    dimensao: "Propriedade & Poder Decisório",
    perguntaNorteadora: "Quem detém os meios de produção e delibera sobre os rumos do trabalho?",
    modeloHeterogestionario: {
      titulo: "Heterogestão Mercantil",
      marcador: "Poder proporcional ao capital",
      descricao:
        "Separação estrutural entre proprietários do capital, corpo gerencial e trabalhadores assalariados; decisões estratégicas concentradas fora do coletivo laboral.",
    },
    modeloSolidario: {
      titulo: "Autogestão & Posse Coletiva",
      marcador: "1 pessoa associada = 1 voto",
      descricao:
        "Posse coletiva dos meios de produção e gestão democrática por assembleias soberanas, circulação transparente de informações e igualdade de direitos decisórios.",
    },
    referenceIds: ["singer-2002"],
  },
  {
    id: "eixo-finalidade",
    codigo: "DIMENSÃO 02",
    dimensao: "Racionalidade & Finalidade Econômica",
    perguntaNorteadora: "Qual critério define o êxito e orienta a organização produtiva?",
    modeloHeterogestionario: {
      titulo: "Acumulação Privada de Capital",
      marcador: "Trabalho subordinado ao lucro",
      descricao:
        "Maximização da rentabilidade financeira sobre o capital investido, tratando a força de trabalho e a natureza como insumos redutíveis a custo.",
    },
    modeloSolidario: {
      titulo: "Reprodução Ampliada da Vida",
      marcador: "O trabalho antes do capital",
      descricao:
        "Centralidade da dignidade humana, da segurança alimentar, do trabalho decente e do bem-estar intergeracional das famílias e comunidades.",
    },
    referenceIds: ["coraggio-2011", "onu-ess-2023"],
  },
  {
    id: "eixo-circulacao",
    codigo: "DIMENSÃO 03",
    dimensao: "Circulação, Mercado & Excedente",
    perguntaNorteadora: "Para onde flui a riqueza gerada pela atividade econômica?",
    modeloHeterogestionario: {
      titulo: "Drenagem Territorial de Valor",
      marcador: "Competição excludente",
      descricao:
        "Concentração de excedentes em cadeias oligopolizadas externas ao território e compressão da renda dos produtores locais.",
    },
    modeloSolidario: {
      titulo: "Redes de Colaboração Solidária",
      marcador: "Realimentação sistêmica",
      descricao:
        "Articulação entre produção associada, finanças solidárias, comércio justo e consumo ético, retendo e reinvestindo o excedente no próprio circuito solidário.",
    },
    referenceIds: ["mance-1999", "mance-2002"],
  },
  {
    id: "eixo-tecnologia",
    codigo: "DIMENSÃO 04",
    dimensao: "Matriz Científica & Sociotécnica",
    perguntaNorteadora: "Como o conhecimento técnico-científico é concebido e apropriado?",
    modeloHeterogestionario: {
      titulo: "Tecnologia Convencional Proprietária",
      marcador: "Controle hierárquico e pacotes fechados",
      descricao:
        "Desenhada para escala intensiva em capital, dependência tecnológica externa, controle heterônomo do ritmo de trabalho e obsolescência acelerada.",
    },
    modeloSolidario: {
      titulo: "Tecnologia Social & Adequação Sociotécnica",
      marcador: "Ciência co-construída e reaplicável",
      descricao:
        "Metodologias e artefatos desenvolvidos em diálogo entre pesquisadores e trabalhadores, adaptados à autogestão, à escala local e à emancipação social.",
    },
    referenceIds: ["dagnino-2014", "rede-if-ecosol-2022"],
  },
  {
    id: "eixo-bioma",
    codigo: "DIMENSÃO 05",
    dimensao: "Território, Cultura & Ecologia",
    perguntaNorteadora: "Como a atividade produtiva se relaciona com os biomas e povos?",
    modeloHeterogestionario: {
      titulo: "Externalização Socioambiental",
      marcador: "Fronteira extrativa predatória",
      descricao:
        "Desterritorialização de comunidades tradicionais, monocultura homogeneizante e conversão predatória de ecossistemas nativos.",
    },
    modeloSolidario: {
      titulo: "Sociobiodiversidade & Floresta em Pé",
      marcador: "Legado Chico Mendes · 15 de Dezembro",
      descricao:
        "Integração entre agroecologia, reservas extrativistas, saberes tradicionais e regeneração ambiental como fundamento da própria viabilidade econômica.",
    },
    referenceIds: ["brasil-dia-ecosol-2019", "ifpa-sicoopes-castanhal"],
  },
];

export const SOLIDARITY_CIRCUIT_STAGES: SolidarityCircuitStage[] = [
  {
    id: "circuito-producao",
    ordem: "ELO 01",
    titulo: "Produção em Autogestão",
    subtitulo: "Cooperativas, associações, grupos agroecológicos e extrativistas",
    descricao:
      "Trabalhadores associados organizam democraticamente a produção com Tecnologias Sociais e respeito aos limites ecológicos do território.",
    autorBase: "Paul Singer & Renato Dagnino",
    referenceIds: ["singer-2002", "dagnino-2014"],
  },
  {
    id: "circuito-comercio",
    ordem: "ELO 02",
    titulo: "Comércio Justo & Solidário",
    subtitulo: "Feiras, centrais de comercialização e compras públicas",
    descricao:
      "Relações transparentes de preço justo aproximam quem produz de quem consome, eliminando atravessamentos predatórios.",
    autorBase: "José Luis Coraggio",
    referenceIds: ["coraggio-2011", "brasil-lei-paul-singer-2024"],
  },
  {
    id: "circuito-consumo",
    ordem: "ELO 03",
    titulo: "Consumo Ético & Crítico",
    subtitulo: "Escolha consciente por bens de origem cooperativa e ecológica",
    descricao:
      "Cada ato de consumo solidário realimenta produtivamente os empreendimentos associados em vez de financiar cadeias excludentes.",
    autorBase: "Euclides André Mance",
    referenceIds: ["mance-1999", "mance-2002"],
  },
  {
    id: "circuito-financas",
    ordem: "ELO 04",
    titulo: "Finanças Solidárias & Reinvestimento",
    subtitulo: "Bancos comunitários, fundos rotativos e cooperativas de crédito",
    descricao:
      "O excedente permanece circulando na comunidade, financiando novos coletivos, formação técnica e infraestrutura social.",
    autorBase: "Mance & Política Nacional (Sinaes)",
    referenceIds: ["mance-2002", "brasil-senaes-2003", "brasil-lei-paul-singer-2024"],
  },
];

export const LEI_PAUL_SINGER_PILLARS: LegalArchitecturePillar[] = [
  {
    id: "lei-pnes",
    dispositivo: "EIXO I · POLÍTICA NACIONAL (PNES)",
    titulo: "Fomento Público Estruturante e Continuado",
    impactoEstrutural:
      "Institui instrumentos permanentes de política de Estado — educação e assessoria técnica autogestionária, acesso a compras governamentais, fomento a bancos comunitários/fundos solidários e pesquisa em tecnologia social.",
    desdobramentoPratico:
      "Fortalece diretamente o papel das incubadoras tecnológicas e núcleos de extensão dos Institutos Federais como entidades de apoio e assessoria.",
    referenceIds: ["brasil-lei-paul-singer-2024", "brasil-senaes-2003"],
  },
  {
    id: "lei-sinaes",
    dispositivo: "EIXO II · SISTEMA NACIONAL (SINAES)",
    titulo: "Governança Federativa e Participação Social",
    impactoEstrutural:
      "Cria o Sistema Nacional de Economia Solidária (Sinaes), articulando União, Estados, Distrito Federal e Municípios com conselhos deliberativos, conferências periódicas e cadastro nacional qualificado.",
    desdobramentoPratico:
      "Permite pactuação descentralizada de recursos, planos estaduais/municipais integrados e monitoramento científico transparente das políticas.",
    referenceIds: ["brasil-lei-paul-singer-2024", "onu-ess-2023"],
  },
  {
    id: "lei-codigo-civil",
    dispositivo: "EIXO III · ART. 44 DO CÓDIGO CIVIL",
    titulo: "Reconhecimento como Pessoa Jurídica Própria",
    impactoEstrutural:
      "Altera a Lei nº 10.406/2002 (Código Civil) para incluir expressamente os empreendimentos de economia solidária no rol das pessoas jurídicas de direito privado.",
    desdobramentoPratico:
      "Supera o histórico impasse jurídico em que grupos autogestionários eram forçados a se registrar sob regimes empresariais ou associativos incompatíveis com sua finalidade econômica não lucrativa e solidária.",
    referenceIds: ["brasil-lei-paul-singer-2024", "singer-2002"],
  },
];
