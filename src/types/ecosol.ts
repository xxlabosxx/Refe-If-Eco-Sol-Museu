export type ReferenceType =
  | "Livro"
  | "Artigo"
  | "Legislação"
  | "Resolução Internacional"
  | "Documento Institucional";

export interface AcademicReference {
  id: string;
  codigoCatalogo: string;
  autor: string;
  ano: number | string;
  titulo: string;
  tipo: ReferenceType;
  fonteEditorialOuOficial: string;
  local?: string;
  citacaoABNT: string;
  sinteseVerificada: string;
  notaDeRigor?: string;
  urlOficial?: string;
}

export type EraThemeToken = "ochre" | "forest" | "terracotta" | "slate";

export interface TimelineEra {
  id: string;
  codigo: string;
  titulo: string;
  intervalo: string;
  subtitulo: string;
  corAcentoHex: string;
  themeToken: EraThemeToken;
}

export interface TimelineMilestone {
  id: string;
  eraId: string;
  numeroCuratorial: string;
  anoExibicao: string;
  dataCompleta?: string;
  titulo: string;
  subtitulo: string;
  resumoNarrativo: string;
  significadoCientifico: string;
  eixoTematico: string;
  referenceIds: string[];
  marcadorEspecial?: string;
}

export type AcervoCategory =
  | "Fundamentos Teóricos"
  | "Redes & Circulação"
  | "Tecnologia Social"
  | "Práxis & Autogestão"
  | "Marco Jurídico";

export interface AcervoItem {
  id: string;
  numeroAcervo: string;
  categoria: AcervoCategory;
  titulo: string;
  autorOuOrigem: string;
  conceitoChave: string;
  sinteseCuratorial: string;
  aprofundamentoTeorico: string;
  implicacaoTerritorial: string;
  desafiosDePesquisa: string;
  referenceIds: string[];
}

export interface ParadigmComparisonAxis {
  id: string;
  codigo: string;
  dimensao: string;
  perguntaNorteadora: string;
  modeloHeterogestionario: {
    titulo: string;
    descricao: string;
    marcador: string;
  };
  modeloSolidario: {
    titulo: string;
    descricao: string;
    marcador: string;
  };
  referenceIds: string[];
}

export interface SolidarityCircuitStage {
  id: string;
  ordem: string;
  titulo: string;
  subtitulo: string;
  descricao: string;
  autorBase: string;
  referenceIds: string[];
}

export interface LegalArchitecturePillar {
  id: string;
  dispositivo: string;
  titulo: string;
  impactoEstrutural: string;
  desdobramentoPratico: string;
  referenceIds: string[];
}

export type RedeNodeCategory = "nucleo" | "eixo" | "evento" | "territorio";

export interface RedeNode {
  id: string;
  sigla: string;
  titulo: string;
  categoria: RedeNodeCategory;
  x: number;
  y: number;
  descricao: string;
  baseTeorica: string;
  referenceIds: string[];
}

export interface RedeConnection {
  from: string;
  to: string;
  rotuloFluxo: string;
}

export interface TerritorialDimensionCard {
  id: string;
  codigo: string;
  frente: string;
  titulo: string;
  descricao: string;
  baseDocumental: string;
  referenceIds: string[];
}

export interface RedePillar {
  id: string;
  codigo: string;
  titulo: string;
  descricao: string;
  entregaveisAcademicos: string[];
  referenceIds: string[];
}
