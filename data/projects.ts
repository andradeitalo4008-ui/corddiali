export type Project = {
  slug: string;
  title: string;
  category: string;
  location?: string;
  area?: string;
  image: string;
  gallery?: string[];
  description: string;
  highlights: string[];
};

export const projects: Project[] = [
  {
    slug: "casa-roma",
    title: "Casa Roma — Vivapark",
    category: "Residencial de Alto Padrão",
    location: "Porto Belo / SC",
    image: "/images/projetos/casa-roma/casa-roma-01.webp",
    gallery: [
      "/images/projetos/casa-roma/casa-roma-02.webp",
      "/images/projetos/casa-roma/casa-roma-03.webp",
      "/images/projetos/casa-roma/casa-roma-04.webp",
    ],
    description:
      "Residência contemporânea de alto padrão no Vivapark Porto Belo, executada com foco em qualidade construtiva, precisão técnica e excelência nos acabamentos.",
    highlights: [
      "Vivapark Porto Belo",
      "Arquitetura contemporânea",
      "Engenharia de precisão",
      "Execução de alto padrão",
    ],
  },

  {
    slug: "casa-all-wert",
    title: "Casa All Resort — Porto Belo",
    category: "Residencial de Alto Padrão",
    location: "Porto Belo / SC",
    image: "/images/projetos/casa-all-wert/all wert - fachada .jpg",

gallery: [
  "/images/projetos/casa-all-wert/all wert - externa.jpg",
  "/images/projetos/casa-all-wert/all wert - externa ensolarado.jpg",
  "/images/projetos/casa-all-wert/all wert - externa ensolarado2.jpg",
],
    
    description:
      "Residência de alto padrão inserida no All Resort Porto Belo, complexo urbanístico que integra moradia, lazer, esporte, natureza e infraestrutura de padrão internacional.",
    highlights: [
      "All Resort Porto Belo",
      "Complexo de 220 hectares",
      "Campo de golfe iluminado",
      "Praia artificial com ondas de surfe",
      "Infraestrutura esportiva premium",
    ],
  },

  {
    slug: "adega-vino",
    title: "Adega Vino!",
    category: "Gastronomia & Hospitality",
    location: "Balneário Camboriú / SC",
    image: "/images/projetos/adega-vino/VINO-FOTO PRINCIPAL.webp",

gallery: [
  "/images/projetos/adega-vino/VINO-ESCADA VERMELHA.webp",
  "/images/projetos/adega-vino/VINO-ESCADA VINHOS.jpeg",
  "/images/projetos/adega-vino/VINO-FACHADA A NOITE.jpeg",
  "/images/projetos/adega-vino/VINO-FOTO ROLHOMETRO.jpeg",
  "/images/projetos/adega-vino/VINO-FRENTE.jpeg",
  "/images/projetos/adega-vino/VINO-FUNDOS VISA DE CIMA.jpeg",
  "/images/projetos/adega-vino/VINO-MESA DE FRENTE ESCADA.jpeg",
  "/images/projetos/adega-vino/VINO-MESA DO LAGO.jpeg",
  "/images/projetos/adega-vino/VINO-PORTA ENTRADA.jpeg",
  "/images/projetos/adega-vino/VINO-PORTA FERRO.jpeg",
  "/images/projetos/adega-vino/VINO-SALA 1.webp",
  "/images/projetos/adega-vino/VINO-SALA3.jpeg",
  "/images/projetos/adega-vino/VINO-SEJA BEM VINO.webp",
  "/images/projetos/adega-vino/VINO-TETO DE TACA.jpeg",
],
    description:
      "Execução comercial de alto padrão para o restaurante Vino! em Balneário Camboriú, com atenção aos acabamentos, iluminação e experiência do ambiente.",
    highlights: [
      "Execução comercial",
      "Acabamentos nobres",
      "Gastronomia & Hospitality",
    ],
  },

 {
  slug: "smart-living",
  title: "Smart Living Container",
  category: "Construção Modular",
  location: "Itajaí / SC",

 image: "/images/projetos/smart-living/SmartLivingContainer-FOTO PRINCIPAL PROJETO.webp",

gallery: [
  "/images/projetos/smart-living/SmartLivingContainer 1 (1).jpeg",
  "/images/projetos/smart-living/SmartLivingContainer 1 (2).jpeg",
  "/images/projetos/smart-living/SmartLivingContainer 1 (3).jpeg",
  "/images/projetos/smart-living/SmartLivingContainer-CORREDOR DE BAIXO.jpeg",
  "/images/projetos/smart-living/SmartLivingContainer-CORREDOR DE CIMA.jpeg",
  "/images/projetos/smart-living/SmartLivingContainer-FOTO1.jpeg",
  "/images/projetos/smart-living/SmartLivingContainer-PROJETO FRENTE.webp",
],

  description:
    "Condomínio residencial modular contemporâneo desenvolvido com foco em eficiência construtiva, racionalização de recursos e agilidade de execução.",

  highlights: [
    "Construção modular",
    "Eficiência construtiva",
    "Velocidade de execução",
  ],
},

  {
    slug: "porto-santo",
    title: "Porto Santo Residence",
    category: "Edifício Vertical",
    location: "Porto Belo / SC",
    area: "4.940 m²",
    image: "/images/projetos/porto-santo/porto-santo-01.webp",
    gallery: [
      "/images/projetos/porto-santo/porto-santo-02.webp",
      "/images/projetos/porto-santo/porto-santo-03.webp",
    ],
    description:
      "Gestão completa do empreendimento junto à construtora. São 4.940 m² de obra distribuídos em 16 pavimentos, com lazer no rooftop, apartamentos de 120 m² e penthouse de 240 m².",
    highlights: [
      "4.940 m² de obra",
      "16 pavimentos",
      "Lazer no rooftop",
      "Apartamentos de 120 m²",
      "Penthouse de 240 m²",
    ],
},
{
  slug: "casacor-floripa",
  title: "CasaCor Floripa",
  category: "Interiores & Execução",
  location: "Florianópolis / SC",

  image: "/images/projetos/casacor-floripa/CASA COR - JANTAR.jpeg",

  gallery: [
    "/images/projetos/casacor-floripa/CASA COR LATERAL JANTAR.jpeg",
    "/images/projetos/casacor-floripa/CASA COR- BAR.jpeg",
    "/images/projetos/casacor-floripa/CASA COR- LEITURA.jpeg",
    "/images/projetos/casacor-floripa/CASA COR- LUIZA E GUILHERME.jpeg",
  ],

  description:
    "Projeto executado para a CasaCor Florianópolis, com foco em acabamento, integração dos ambientes e excelência na execução.",

  highlights: [
    "CasaCor Florianópolis",
    "Execução de interiores",
    "Acabamentos de alto padrão",
    "Detalhamento e precisão",
  ],
},
  {
    slug: "retrofit-fachada",
    title: "Retrofit de Fachada",
    category: "Reforma & Retrofit",
    image: "/images/projetos/retrofit-fachada/retrofit-fachada-01.jpg",
    gallery: [
      "/images/projetos/retrofit-fachada/retrofit-fachada-02.jpg",
      "/images/projetos/retrofit-fachada/retrofit-fachada-03.jpg",
    ],
    description:
      "Projeto de reforma com retrofit de fachada, combinando brise em madeira imbuia, pedra natural moledo, detalhes metálicos pretos e vegetação tropical. Projeto arquitetônico do Studio Caupê.",
    highlights: [
      "Brise em madeira imbuia",
      "Pedra natural moledo",
      "Detalhes metálicos pretos",
      "Vegetação tropical",
    ],
  },
  {
    slug: "residencia-contemporanea",
    title: "Residência Contemporânea",
    category: "Residencial de Alto Padrão",
    image: "/images/projetos/residencia-contemporanea/residencia-contemporanea-01.jpg",
    gallery: [
      "/images/projetos/residencia-contemporanea/residencia-contemporanea-02.jpg",
      "/images/projetos/residencia-contemporanea/residencia-contemporanea-03.jpg",
      "/images/projetos/residencia-contemporanea/residencia-contemporanea-04.jpg",
      "/images/projetos/residencia-contemporanea/residencia-contemporanea-05.jpg",
      "/images/projetos/residencia-contemporanea/residencia-contemporanea-06.jpg",
    ],
    description:
      "Residência contemporânea de dois pavimentos com grandes panos de vidro, revestimento em pedra, sacada e área externa com espelho d'água. Projeto de Matheus Xavier Arquitetura e Interiores.",
    highlights: [
      "Grandes panos de vidro",
      "Revestimento em pedra",
      "Sacada com guarda-corpo de vidro",
      "Área externa integrada",
    ],
  },
];
