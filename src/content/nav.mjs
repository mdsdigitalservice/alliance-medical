// Navegação do cabeçalho. `product` = slug de página local desta prévia;
// `href` = página real no site em produção (abre em nova aba).
const P = 'https://alliancemedical.med.br';

export const utilityLinks = [
  { label: 'Início', local: 'index.html' },
  { label: 'Sobre nós', local: 'index.html#sobre' },
  { label: 'Contato', local: 'index.html#contato' },
  { label: 'Ouvidoria', href: `${P}/denuncie/` }
];

export const specialties = [
  { label: 'Cardiologia', href: `${P}/cardiologia/` },
  { label: 'Saúde da Mulher', href: `${P}/womens-healthcare/` },
  { label: 'Radiologia', href: `${P}/radiologia/` }
];

// Submenu de "Soluções": coluna esquerda = grupos, direita = itens (estrutura do site atual).
export const solutionsMenu = [
  {
    label: 'Diagnóstico por Imagem',
    items: [
      { label: 'Densitometria Óssea', href: `${P}/densitometria-ossea/` },
      { label: 'Tomografia Computadorizada', product: 'revolution-apex' },
      { label: 'Ressonância Magnética', href: `${P}/c/diagnostico-por-imagem/ressonancia-magnetica/` },
      { label: 'Raio-X', href: `${P}/c/diagnostico-por-imagem/raio-x/` },
      { label: 'Arco Cirúrgico', product: 'oec-one-asd' },
      { label: 'Hemodinamicas', href: `${P}/c/diagnostico-por-imagem/hemodinamicas/allia/` }
    ]
  },
  {
    label: 'Ultrassom',
    items: [
      { label: 'Primary Care', href: `${P}/c/ultrassom/primary-care/` },
      { label: 'General Imaging', href: `${P}/c/ultrassom/general-imaging/` },
      { label: 'Women’s Healthcare', href: `${P}/c/ultrassom/womens-healthcare/` },
      { label: 'CVUS – Ultrassom Cardiovascular', href: `${P}/c/ultrassom/cvus-ultrassom-cardiovascular/` },
      { label: 'Point Of Care', href: `${P}/c/ultrassom/point-of-care/` },
      { label: 'Vscan Air', product: 'vscan-air' },
      { label: 'Invenia ABUS Ultrassom', href: `${P}/invenia-abus-ultrassom/` }
    ]
  }
];
