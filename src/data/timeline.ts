import type { TimelineEra, TimelineMilestone } from "@/types/ecosol";

export const TIMELINE_ERAS: TimelineEra[] = [
  {
    id: "era-raizes",
    codigo: "ERA I",
    titulo: "Raízes Operárias & Luta Florestal",
    intervalo: "1844 — 1988",
    subtitulo:
      "Dos princípios cooperativistas de Rochdale à resistência extrativista amazônica de Chico Mendes.",
    corAcentoHex: "#7C4D25",
    themeToken: "ochre",
  },
  {
    id: "era-sintese",
    codigo: "ERA II",
    titulo: "Autogestão & Institucionalização",
    intervalo: "1990 — 2019",
    subtitulo:
      "Empresas recuperadas, formulação teórica brasileira, criação da SENAES e o 15 de dezembro em lei.",
    corAcentoHex: "#9E3B24",
    themeToken: "terracotta",
  },
  {
    id: "era-rede",
    codigo: "ERA III",
    titulo: "Rede Federal, ONU & Lei Paul Singer",
    intervalo: "2022 — Atual",
    subtitulo:
      "A Rede IF-EcoSol, o reconhecimento multilateral da ONU e a consolidação jurídica pela Lei nº 15.068/2024.",
    corAcentoHex: "#1F513F",
    themeToken: "forest",
  },
];

export const TIMELINE_MILESTONES: TimelineMilestone[] = [
  {
    id: "marco-rochdale-1844",
    eraId: "era-raizes",
    numeroCuratorial: "01",
    anoExibicao: "1844",
    dataCompleta: "21 de dezembro de 1844",
    titulo: "Pioneiros de Rochdale e os Fundamentos Cooperativistas",
    subtitulo: "Gênese histórica da autogestão operária moderna",
    resumoNarrativo:
      "A experiência dos tecelões de Rochdale (Inglaterra) sistematizou princípios de adesão livre, gestão democrática ('um membro, um voto') e distribuição equitativa de sobras como resposta às condições precárias da industrialização.",
    significadoCientifico:
      "Na historiografia sistematizada por Paul Singer, Rochdale constitui a matriz organizacional que inspira o cooperativismo autêntico e dialoga, no século XX, com o ressurgimento contemporâneo da Economia Solidária.",
    eixoTematico: "Antecedentes Históricos",
    referenceIds: ["singer-2002"],
  },
  {
    id: "marco-chico-mendes-1944-1988",
    eraId: "era-raizes",
    numeroCuratorial: "02",
    anoExibicao: "1944–1988",
    dataCompleta: "15 de dezembro de 1944 — 22 de dezembro de 1988",
    titulo: "Chico Mendes: Floresta em Pé e Associativismo Extrativista",
    subtitulo: "O nascimento em 15 de dezembro que nomeia a efeméride nacional",
    resumoNarrativo:
      "Nascido em 15 de dezembro de 1944 em Xapuri (AC), Francisco Alves Mendes Filho articulou sindicatos de trabalhadores rurais, empates contra o desmatamento e a proposta das Reservas Extrativistas, integrando justiça social, reforma agrária sustentável e modos de vida comunitários.",
    significadoCientifico:
      "A vinculação entre sociobiodiversidade amazônica, organização coletiva do trabalho e preservação territorial faz do natalício de Chico Mendes o símbolo ético e histórico do Dia Nacional da Economia Solidária.",
    eixoTematico: "Território, Trabalho & Ecologia",
    referenceIds: ["brasil-dia-ecosol-2019"],
    marcadorEspecial: "DATA SÍMBOLO: 15 DE DEZEMBRO",
  },
  {
    id: "marco-movimentos-1990",
    eraId: "era-sintese",
    numeroCuratorial: "03",
    anoExibicao: "Anos 1980–1990",
    dataCompleta: "Transição democrática e crise do trabalho assalariado",
    titulo: "Movimentos Populares, Agroecologia e Empresas Recuperadas",
    subtitulo: "A emergência da Economia Solidária contemporânea no Brasil",
    resumoNarrativo:
      "Frente ao desemprego estrutural e à precarização das décadas de 1980 e 1990, comunidades eclesiais de base, pastorais sociais, associações de catadores, grupos artesanais, agricultores agroecológicos e trabalhadores que assumiram fábricas falidas em autogestão reinventaram formas associativas de produção.",
    significadoCientifico:
      "Esse ciclo prático impulsionou formulações teóricas originais na América Latina — de Singer (posse coletiva e autogestão), Coraggio (reprodução ampliada da vida) e Mance (redes de colaboração solidária).",
    eixoTematico: "Práxis Popular & Teoria",
    referenceIds: ["singer-2002", "coraggio-2011", "mance-1999"],
  },
  {
    id: "marco-senaes-2003",
    eraId: "era-sintese",
    numeroCuratorial: "04",
    anoExibicao: "2003",
    dataCompleta: "Maio / Junho de 2003",
    titulo: "Criação da SENAES e Articulação com o FBES",
    subtitulo: "A Economia Solidária ingressa na agenda pública federal",
    resumoNarrativo:
      "Por meio da Lei nº 10.683/2003 e do Decreto nº 4.764/2003, foi instituída a Secretaria Nacional de Economia Solidária (SENAES) no Ministério do Trabalho e Emprego, tendo Paul Singer como primeiro secretário nacional, em diálogo orgânico com o Fórum Brasileiro de Economia Solidária (FBES), as Conferências Nacionais e o mapeamento via SIES/Cadsol.",
    significadoCientifico:
      "Pela primeira vez no Estado brasileiro, práticas econômicas autogestionárias passaram a contar com política pública específica, fomento a finanças solidárias, incubadoras tecnológicas e sistemas de informação.",
    eixoTematico: "Política Pública & Estado",
    referenceIds: ["brasil-senaes-2003", "singer-2002"],
  },
  {
    id: "marco-lei-dia-ecosol-2019",
    eraId: "era-sintese",
    numeroCuratorial: "05",
    anoExibicao: "2019",
    dataCompleta: "10 de dezembro de 2019",
    titulo: "Lei nº 13.928/2019: Dia Nacional da Economia Solidária",
    subtitulo: "Consagração legal da data de 15 de dezembro em todo o país",
    resumoNarrativo:
      "Sancionada em dezembro de 2019, a Lei Federal nº 13.928 instituiu oficialmente o dia 15 de dezembro como o Dia Nacional da Economia Solidária, reconhecendo o protagonismo dos empreendimentos solidários, da sociedade civil e das instituições públicas na data natalícia de Chico Mendes.",
    significadoCientifico:
      "Transforma a memória social da luta extrativista e autogestionária em efeméride oficial do calendário cívico brasileiro, estimulando jornadas acadêmicas, feiras solidárias e balanços científicos anuais.",
    eixoTematico: "Marco Legal",
    referenceIds: ["brasil-dia-ecosol-2019"],
    marcadorEspecial: "LEI FEDERAL Nº 13.928/2019",
  },
  {
    id: "marco-rede-if-ecosol-2022",
    eraId: "era-rede",
    numeroCuratorial: "06",
    anoExibicao: "2022",
    dataCompleta: "2022 — Em atividade contínua",
    titulo: "Criação da Rede IF-EcoSol na Rede Federal EPCT",
    subtitulo: "Ensino, pesquisa, extensão e inovação social em rede",
    resumoNarrativo:
      "Instituída no âmbito da Rede Federal de Educação Profissional, Científica e Tecnológica (cuja base legal remonta à Lei nº 11.892/2008), a Rede IF-EcoSol conecta Institutos Federais, incubadoras tecnológicas, grupos de pesquisa e eventos como o SICOOPES (IFPA — Campus Castanhal) para apoiar empreendimentos solidários nos territórios.",
    significadoCientifico:
      "Consolida a indissociabilidade entre produção científica, Tecnologia Social (Dagnino) e extensão popular, aproximando mestrandos, doutores e discentes das demandas concretas de cooperativas e associações.",
    eixoTematico: "Ciência, Rede Federal & Território",
    referenceIds: [
      "rede-if-ecosol-2022",
      "brasil-epct-2008",
      "dagnino-2014",
      "ifpa-sicoopes-castanhal",
    ],
  },
  {
    id: "marco-onu-2023",
    eraId: "era-rede",
    numeroCuratorial: "07",
    anoExibicao: "2023",
    dataCompleta: "18 de abril de 2023",
    titulo: "Resolução A/RES/77/281 da ONU sobre Economia Social e Solidária",
    subtitulo: "Reconhecimento multilateral inédito pela Assembleia Geral",
    resumoNarrativo:
      "A 77ª Assembleia Geral das Nações Unidas adotou, sem votação contrária, a Resolução A/RES/77/281 ('Promoting the social and solidarity economy for sustainable development'), reconhecendo o papel da ESS para o trabalho decente, a resiliência a crises e o alcance dos ODS da Agenda 2030.",
    significadoCientifico:
      "Insere o debate brasileiro e latino-americano em convergência direta com a agenda multilateral internacional, legitimando políticas públicas de fomento e pesquisa comparada em ESS.",
    eixoTematico: "Agenda Multilateral",
    referenceIds: ["onu-ess-2023"],
  },
  {
    id: "marco-lei-paul-singer-2024",
    eraId: "era-rede",
    numeroCuratorial: "08",
    anoExibicao: "2024",
    dataCompleta: "23 de dezembro de 2024",
    titulo: "Lei nº 15.068/2024 (Lei Paul Singer) & Criação do Sinaes",
    subtitulo: "Segurança jurídica e reconhecimento no Código Civil brasileiro",
    resumoNarrativo:
      "A Lei nº 15.068/2024 instituiu a Política Nacional de Economia Solidária e o Sistema Nacional de Economia Solidária (Sinaes), além de alterar o art. 44 do Código Civil (Lei nº 10.406/2002) para reconhecer formalmente os empreendimentos de economia solidária entre as pessoas jurídicas de direito privado.",
    significadoCientifico:
      "Representa a inflexão jurídica contemporânea mais relevante do campo no Brasil: supera a lacuna de tipificação civil, estrutura a articulação federativa e cria um novo horizonte de pesquisas jurídicas, econômicas e territoriais.",
    eixoTematico: "Inflexão Jurídica Contemporânea",
    referenceIds: ["brasil-lei-paul-singer-2024", "singer-2002"],
    marcadorEspecial: "LEI PAUL SINGER · Nº 15.068/2024",
  },
];
