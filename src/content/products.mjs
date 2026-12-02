// Três produtos reais do catálogo atual (alliancemedical.med.br), uma por categoria.
// Fonte: página de cada produto no site em produção. Texto normalizado para pt-BR e SEM
// superlativos/promessas comerciais ("mais potente", "padrão-ouro", "referência mundial" etc.).
// Não há preços, certificações ou registros ANVISA: nada disso consta nas páginas de origem.
export const products = [
  {
    slug: 'revolution-apex',
    name: 'Revolution™ Apex',
    brand: 'GE HealthCare',
    category: 'Tomografia Computadorizada',
    categoryId: 'tomografia',
    sourceUrl: 'https://alliancemedical.med.br/p/revolution-apex/',
    tagline: 'Tomografia computadorizada com reconstrução por Deep Learning',
    summary:
      'Sistema de tomografia computadorizada da GE HealthCare que combina o tubo de raio-X Quantix™ 160, a reconstrução de imagem por Deep Learning TrueFidelity™ e imagem espectral GSI Pro, com aplicações em cardiologia, oncologia, neuro e trauma.',
    cardPoints: ['Reconstrução TrueFidelity™ (Deep Learning)', 'Tubo Quantix™ 160', 'Imagem espectral GSI Pro'],
    images: [
      { src: 'images/products/apex-2.webp', alt: 'Tomógrafo Revolution Apex, vista em perspectiva com a mesa do paciente' },
      { src: 'images/products/apex-1.webp', alt: 'Tomógrafo Revolution Apex, vista frontal do gantry' },
      { src: 'images/products/apex-3.webp', alt: 'Três configurações do Revolution Apex em uma sala' }
    ],
    description: [
      'O Revolution™ Apex combina hardware de alta potência com a inteligência artificial Edison™ da GE HealthCare, para exames de tomografia computadorizada em diferentes perfis de paciente e de complexidade clínica.',
      'O sistema é modular: a instituição pode começar com uma configuração e fazer o upgrade de capacidades conforme a demanda cresce, sem trocar o gantry.'
    ],
    features: [
      ['TrueFidelity™', 'Reconstrução de imagem por Deep Learning, treinada com imagens de alta definição, para exames com textura de imagem natural e baixo ruído, inclusive com dose reduzida de radiação.'],
      ['Tubo Quantix™ 160', 'Fornece a energia necessária para exames de alta resolução em pacientes obesos e para aquisições espectrais contínuas.'],
      ['Detector de 160 mm e rotação de 0,23 s', 'Cobertura de detector de 160 mm e velocidade de rotação de 0,23 segundos.'],
      ['Gemstone Spectral Imaging (GSI) Pro', 'Caracterização tecidual avançada: diferenciação de materiais (como iodo e cálcio) e redução de artefatos metálicos, útil em oncologia e ortopedia.'],
      ['Arquitetura modular', 'Upgrade de capacidades conforme a demanda, sem a necessidade de trocar o gantry.'],
      ['Gantry de 80 cm', 'Abertura de 80 cm para acesso em exames de trauma e intervenção.']
    ],
    specs: [
      ['Arquitetura de reconstrução', 'TrueFidelity™ (Deep Learning de nova geração)'],
      ['Tubo de raio-X', 'Quantix™ 160'],
      ['Cobertura de detector', '160 mm'],
      ['Velocidade de rotação', '0,23 segundos'],
      ['Resolução espacial', 'Alta definição submilimétrica'],
      ['Capacidade espectral', 'GSI Pro (aquisição e análise espectral nativa)'],
      ['Abertura do gantry', '80 cm'],
      ['Gestão de dose', 'ASiR-V™ combinada com Deep Learning'],
      ['Aplicações', 'Pesquisa, cardiologia avançada, oncologia, neuro e trauma']
    ]
  },
  {
    slug: 'oec-one-asd',
    name: 'OEC One ASD',
    brand: 'GE HealthCare',
    category: 'Arco Cirúrgico',
    categoryId: 'arco-cirurgico',
    sourceUrl: 'https://alliancemedical.med.br/p/oec-one-asd/',
    tagline: 'Arco cirúrgico móvel com monitor 4K integrado',
    summary:
      'Arco cirúrgico móvel “all-in-one” da GE HealthCare, com monitor 4K de 27 polegadas acoplado ao braço do equipamento, indicado para procedimentos de ortopedia, urologia, medicina da dor e cirurgia geral.',
    cardPoints: ['Monitor 4K de 27" no próprio arco', 'Touchscreens em ambos os lados', 'Conectividade DICOM 3.0'],
    images: [
      { src: 'images/products/oec-3.jpg', alt: 'Arco cirúrgico OEC One ASD com monitor 4K acoplado ao braço' },
      { src: 'images/products/oec-2.jpg', alt: 'OEC One ASD em uso em sala cirúrgica, com a equipe posicionada junto ao paciente' },
      { src: 'images/products/oec-1.jpg', alt: 'OEC One ASD, vista lateral do arco em C' }
    ],
    description: [
      'O OEC One ASD integra a tecnologia de imagem e o monitor no próprio braço do arco cirúrgico, de modo que a imagem fique na linha de visão do cirurgião, sem torre de monitores separada e com menos cabos na sala.',
      'O sistema inicia rapidamente e possui bateria interna para transporte (modo Standby).'
    ],
    features: [
      ['Monitor 4K de 27 polegadas', 'Acoplado ao arco, com braço articulado que permite posicionar a imagem onde a equipe precisa.'],
      ['Painéis touchscreen nos dois lados', 'Interface espelhada em ambos os lados do arco para ajustes de imagem rápidos e intuitivos.'],
      ['Fluxo ClearView', 'Pós-processamento que reduz o ruído da imagem preservando a definição de bordas.'],
      ['Processamento de imagem OEC', 'Ajuste automático de contraste e brilho.'],
      ['Gestão de dose', 'Modos de baixa dose e tecnologia Smart Dose integrada.'],
      ['Integração hospitalar', 'Conectividade DICOM 3.0.']
    ],
    specs: [
      ['Tipo de design', 'All-in-one (monitor e processamento integrados)'],
      ['Tecnologia do detector', 'Intensificador de imagem de alta resolução (9" ou 12")'],
      ['Monitor principal', 'LCD 4K de 27 polegadas com braço articulado'],
      ['Processamento de imagem', 'Cadeia de imagem digital 1k x 1k'],
      ['Interface do usuário', 'Painéis touchscreen em ambos os lados do arco'],
      ['Especialidades', 'Ortopedia, urologia, medicina da dor e cirurgia geral'],
      ['Gestão de dose', 'Modos de baixa dose e tecnologia Smart Dose integrada'],
      ['Conectividade', 'DICOM 3.0']
    ]
  },
  {
    slug: 'vscan-air',
    name: 'Vscan Air™',
    brand: 'GE HealthCare',
    category: 'Ultrassom',
    categoryId: 'ultrassom',
    sourceUrl: 'https://alliancemedical.med.br/p/vscan-air/',
    tagline: 'Ultrassom portátil sem fio com sonda dupla',
    summary:
      'Ultrassom portátil sem fio da GE HealthCare, com sonda dupla (curva e linear) no mesmo dispositivo, que se conecta ao dispositivo móvel para exames à beira do leito (Point of Care).',
    cardPoints: ['Sonda dupla curva + linear', 'Bluetooth e Wi-Fi, iOS e Android', 'Proteção IP67'],
    images: [
      { src: 'images/products/vscan-2.webp', alt: 'Vscan Air ao lado de um smartphone exibindo imagem de ultrassom com Doppler colorido' },
      { src: 'images/products/vscan-1.webp', alt: 'Vscan Air com o aplicativo aberto em um smartphone' },
      { src: 'images/products/vscan-0.webp', alt: 'Vscan Air, vista frontal da sonda' }
    ],
    description: [
      'O Vscan Air™ foi desenhado para profissionais que precisam de mobilidade sem cabos. Com a sonda dupla em um único dispositivo, é possível alternar entre uma avaliação abdominal profunda e um exame vascular superficial sem trocar de equipamento.',
      'Pelo aplicativo Vscan Air, o profissional gerencia imagens, faz medições e compartilha dados. O sistema oferece armazenamento em nuvem e integração DICOM.'
    ],
    features: [
      ['Sonda dupla sem fio', 'Transdutor curvo e linear integrados no mesmo dispositivo, para estruturas profundas e superficiais.'],
      ['Conexão com dispositivo móvel', 'Bluetooth Low Energy e Wi-Fi, compatível com iOS e Android.'],
      ['Resistência', 'Proteção IP67 (imersão em água e desinfecção) e teste de queda conforme a norma MIL-STD-810G.'],
      ['Aplicativo Vscan Air', 'Gestão de imagens, medições e compartilhamento de dados, com armazenamento em nuvem e integração DICOM.'],
      ['Bateria', 'Até 50 minutos de exames contínuos, com carregamento rápido.'],
      ['Modos de imagem', 'B-Mode, Doppler Colorido, M-Mode e Power Doppler.']
    ],
    specs: [
      ['Tipo de transdutor', 'Sonda dupla sem fio (curva e linear integradas)'],
      ['Aplicações (curva)', 'Abdominal, obstetrícia, ginecologia, urologia e pulmonar'],
      ['Aplicações (linear)', 'Vascular, musculoesquelético, pequenas partes e nervos'],
      ['Conectividade', 'Bluetooth Low Energy e Wi-Fi (compatível com iOS e Android)'],
      ['Classificação de proteção', 'IP67'],
      ['Durabilidade', 'Testado contra quedas conforme a norma MIL-STD-810G'],
      ['Bateria', 'Até 50 minutos de exames contínuos (carregamento rápido)'],
      ['Modos de imagem', 'B-Mode, Doppler Colorido, M-Mode e Power Doppler']
    ]
  }
];

export const bySlug = Object.fromEntries(products.map((p) => [p.slug, p]));
