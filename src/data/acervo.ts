import type { AcervoCategory, AcervoItem } from "@/types/ecosol";

export const ACERVO_CATEGORIES: AcervoCategory[] = [
  "Fundamentos Teóricos",
  "Redes & Circulação",
  "Tecnologia Social",
  "Práxis & Autogestão",
  "Marco Jurídico",
];

export const ACERVO_ITEMS: AcervoItem[] = [
  {
    id: "acervo-autogestao-singer",
    numeroAcervo: "PEÇA 01",
    categoria: "Fundamentos Teóricos",
    titulo: "Autogestão & Posse Coletiva",
    autorOuOrigem: "Paul Singer (2002)",
    conceitoChave: "Democracia no local de trabalho",
    sinteseCuratorial:
      "Na sistematização de Singer, a empresa solidária rompe com a separação entre quem decide e quem executa: os trabalhadores detêm coletivamente os meios de produção e deliberam de forma democrática sobre o processo produtivo e a partilha dos resultados.",
    aprofundamentoTeorico:
      "Ao contrário da empresa heterogestionária centrada na maximização do lucro sobre o capital investido, a autogestão subordina a organização econômica à igualdade de direitos entre sócios-trabalhadores, exigindo transparência contábil, formação continuada e assembleias deliberativas.",
    implicacaoTerritorial:
      "Fundamental na consolidação de cooperativas populares, associações de catadores e fábricas recuperadas por trabalhadores em todo o Brasil.",
    desafiosDePesquisa:
      "Investigar como escalar práticas autogestionárias sem burocratização interna e com acesso estável a crédito e compras públicas.",
    referenceIds: ["singer-2002"],
  },
  {
    id: "acervo-reproducao-vida-coraggio",
    numeroAcervo: "PEÇA 02",
    categoria: "Fundamentos Teóricos",
    titulo: "Reprodução Ampliada da Vida",
    autorOuOrigem: "José Luis Coraggio (2011)",
    conceitoChave: "O trabalho antes do capital",
    sinteseCuratorial:
      "Coraggio propõe deslocar o critério de racionalidade econômica: o objetivo da 'outra economia' não é a acumulação ilimitada de capital, mas a reprodução ampliada da vida humana e comunitária em condições de dignidade.",
    aprofundamentoTeorico:
      "Articula cinco princípios de integração econômica — trabalho associado, reciprocidade, redistribuição, troca em mercados solidários e planejamento democrático — demonstrando que a economia popular latino-americana possui racionalidade própria quando organizada em chave solidária.",
    implicacaoTerritorial:
      "Permite ler economicamente feiras agroecológicas, bancos comunitários, redes de economia do cuidado e sistemas locais de troca sem reduzi-los a 'informalidade'.",
    desafiosDePesquisa:
      "Mensurar indicadores multidimensionais de bem-estar territorial para além do PIB ou do faturamento isolado.",
    referenceIds: ["coraggio-2011"],
  },
  {
    id: "acervo-redes-mance",
    numeroAcervo: "PEÇA 03",
    categoria: "Redes & Circulação",
    titulo: "Redes de Colaboração Solidária",
    autorOuOrigem: "Euclides André Mance (1999; 2002)",
    conceitoChave: "Realimentação produtiva e consumo ético",
    sinteseCuratorial:
      "Empreendimentos solidários isolados sofrem forte pressão competitiva. A teoria das redes de colaboração solidária demonstra que a integração entre produtores, distribuidores, finanças solidárias e consumidores conscientes gera sinergia sistêmica.",
    aprofundamentoTeorico:
      "Inspirado na teoria da complexidade e na filosofia da libertação, Mance modela fluxos econômicos capazes de reter valor dentro dos próprios circuitos solidários: o excedente gerado em um elo financia novos empreendimentos e substitui insumos convencionais por produção solidária.",
    implicacaoTerritorial:
      "Orienta a formação de centrais de comercialização, clubes de compras coletivas e articulações intermunicipais apoiadas pela Rede IF-EcoSol.",
    desafiosDePesquisa:
      "Mapear gargalos logísticos, interoperabilidade digital e governança de cadeias produtivas em rede.",
    referenceIds: ["mance-1999", "mance-2002"],
  },
  {
    id: "acervo-tecnologia-social-dagnino",
    numeroAcervo: "PEÇA 04",
    categoria: "Tecnologia Social",
    titulo: "Tecnologia Social & Adequação Sociotécnica",
    autorOuOrigem: "Renato Dagnino (2014)",
    conceitoChave: "Ciência co-construída com a comunidade",
    sinteseCuratorial:
      "A tecnologia não é neutra. Em contraponto à tecnologia convencional desenhada para controle hierárquico e lucro privado, a Tecnologia Social (TS) envolve produtos, técnicas e metodologias reaplicáveis desenvolvidas em interação direta com comunidades.",
    aprofundamentoTeorico:
      "Dagnino formula o conceito de Adequação Sociotécnica (AST): adaptar e redesenhar o conhecimento científico-tecnológico para torná-lo compatível com a autogestão, a preservação ambiental, a escala local e a emancipação dos trabalhadores.",
    implicacaoTerritorial:
      "Eixo estruturante das Incubadoras Tecnológicas de Cooperativas Populares e dos projetos de pesquisa aplicada dos Institutos Federais.",
    desafiosDePesquisa:
      "Integrar currículos de engenharia, computação e ciências agrárias à metodologia participativa de AST.",
    referenceIds: ["dagnino-2014", "rede-if-ecosol-2022"],
  },
  {
    id: "acervo-sociobiodiversidade-mendes",
    numeroAcervo: "PEÇA 05",
    categoria: "Práxis & Autogestão",
    titulo: "Extrativismo Sustentável & Floresta em Pé",
    autorOuOrigem: "Legado Chico Mendes · Lei nº 13.928/2019",
    conceitoChave: "Justiça social e territorialidade amazônica",
    sinteseCuratorial:
      "O 15 de dezembro homenageia Chico Mendes (1944–1988), cuja prática sindical e ambientalista demonstrou que a conservação da floresta depende do protagonismo econômico e político das populações tradicionais que nela vivem e trabalham.",
    aprofundamentoTeorico:
      "As Reservas Extrativistas representam uma síntese institucional brasileira entre propriedade coletiva/uso comum da terra, cadeias da sociobiodiversidade e organização associativa — antecipando debates globais sobre transição ecológica justa.",
    implicacaoTerritorial:
      "Conecta diretamente a atuação de campi amazônicos e rurais dos Institutos Federais (como no Pará e em toda a Amazônia Legal) às cadeias agroextrativistas e à soberania alimentar.",
    desafiosDePesquisa:
      "Valorizar saberes tradicionais na certificação participativa, no beneficiamento local e na repartição justa de benefícios.",
    referenceIds: ["brasil-dia-ecosol-2019", "ifpa-sicoopes-castanhal"],
  },
  {
    id: "acervo-lei-paul-singer-2024",
    numeroAcervo: "PEÇA 06",
    categoria: "Marco Jurídico",
    titulo: "Personalidade Jurídica Solidária & Sinaes",
    autorOuOrigem: "Lei nº 15.068/2024 (Lei Paul Singer)",
    conceitoChave: "Segurança jurídica e pacto federativo",
    sinteseCuratorial:
      "Sancionada em 23 de dezembro de 2024, a Lei nº 15.068 instituiu a Política Nacional de Economia Solidária, o Sistema Nacional de Economia Solidária (Sinaes) e reconheceu no Código Civil os empreendimentos de economia solidária.",
    aprofundamentoTeorico:
      "Ao alterar o art. 44 da Lei nº 10.406/2002 (Código Civil), a norma resolve um entrave histórico de enquadramento jurídico que frequentemente obrigava coletivos autogestionários a adotarem formatos societários inadequados à sua natureza democrática e solidária.",
    implicacaoTerritorial:
      "Abre caminho para editais específicos, compras públicas solidárias, fundos estaduais/municipais articulados ao Sinaes e assessoria jurídica universitária e dos IFs.",
    desafiosDePesquisa:
      "Acompanhar a regulamentação infralegal do Sinaes e os efeitos práticos da alteração do Código Civil sobre os empreendimentos.",
    referenceIds: ["brasil-lei-paul-singer-2024", "brasil-senaes-2003"],
  },
];
