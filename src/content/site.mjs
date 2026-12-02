// Dados reais da Alliance Medical, extraídos do site atual (alliancemedical.med.br).
// Editar aqui atualiza home, produtos e rodapé.
export const site = {
  name: 'Alliance Medical',
  productionUrl: 'https://alliancemedical.med.br',
  // URL pública desta versão (usada em og:url/og:image; precisa ser absoluta para o WhatsApp)
  publicUrl: 'https://mdsdigitalservice.github.io/alliance-medical/',
  title: 'Alliance Medical | Distribuidor autorizado GE HealthCare em MT e Norte',
  description:
    'Distribuidor autorizado GE HealthCare em MT, AC, RO, AM, RR, PA e AP. Ultrassom e diagnóstico por imagem para clínicas e hospitais.',
  headline: 'Ultrassom e diagnóstico por imagem para clínicas e hospitais de MT e do Norte',
  lead:
    'Distribuidor autorizado GE HealthCare em MT, AC, RO, AM, RR, PA e AP. Ajudamos você a escolher o equipamento certo, treinamos sua equipe e seguimos ao seu lado depois da compra.',
  contact: {
    whatsappNumber: '5565981300022',
    whatsappDefaultText:
      'Olá, preciso falar com um especialista, vim do site e preciso de mais informações.',
    phone: '0800 932 0800',
    phoneHref: 'tel:08009320800',
    email: 'comercial@alliancemedical.med.br',
    address: [
      'Condomínio Edifício Master Center',
      'R. Des. Ferreira Mendes, 233 - Sala 75 e 76',
      'Centro Sul, Cuiabá - MT, 78020-200'
    ],
    mapsUrl: 'https://maps.app.goo.gl/PT37PUpgJSbWa4uT8',
    cnpj: '15.371.895/0001-48'
  },
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/alliancemedicalbrasil/' },
    { label: 'Facebook', href: 'https://www.facebook.com/paginaalliancemedical' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/company/alliance-medical/' }
  ],
  states: [
    ['MT', 'Mato Grosso'], ['AC', 'Acre'], ['RO', 'Rondônia'], ['AM', 'Amazonas'],
    ['RR', 'Roraima'], ['PA', 'Pará'], ['AP', 'Amapá']
  ],
  // Páginas institucionais que continuam no site em produção (abrem em nova aba).
  legal: [
    { label: 'Política de Privacidade', href: 'https://alliancemedical.med.br/privacidade/' },
    { label: 'Termos de Uso', href: 'https://alliancemedical.med.br/termos-de-uso/' },
    { label: 'Código de Ética', href: 'https://alliancemedical.med.br/codigo-de-etica/' },
    { label: 'Política da Qualidade', href: 'https://alliancemedical.med.br/politica-da-qualidade/' },
    { label: 'Tecnovigilância', href: 'https://alliancemedical.med.br/tecnovigilancia/' },
    { label: 'Canal de denúncias', href: 'https://alliancemedical.med.br/denuncie/' }
  ],
  about: {
    intro:
      'A Alliance Medical é distribuidora autorizada GE HealthCare em Mato Grosso, Acre, Rondônia, Amazonas, Roraima, Pará e Amapá, com sede em Cuiabá-MT. Levamos ultrassom, densitometria e diagnóstico por imagem a clínicas, consultórios e hospitais da região.',
    journey:
      'Acompanhamos o cliente em toda a jornada: ajudamos a escolher o equipamento certo, cuidamos da aquisição, treinamos a equipe com aplicação clínica e seguimos ao lado depois da compra com o programa Care+.',
    portfolio:
      'Nosso portfólio vai do raio-X e do ultrassom à tomografia e à ressonância magnética, com tecnologia GE HealthCare.',
    purpose: 'Transformamos tecnologia em cuidado.',
    values: [
      ['Integridade', 'Ética, transparência e respeito às leis em cada negociação, com Código de Ética e Conduta e Programa de Compliance.'],
      ['Proximidade', 'Equipe comercial e de aplicação clínica presente nos sete estados onde atuamos.'],
      ['Foco no cliente', 'Cada ação, tecnologia e serviço é guiado pelo compromisso de oferecer excelência, confiança e cuidado.'],
      ['Espírito de equipe', 'Juntos, somamos talentos, compartilhamos conquistas e transformamos desafios em resultados.']
    ]
  },
  services: {
    title: 'Da escolha do equipamento ao suporte',
    intro:
      'Apoiamos clínicas e hospitais de MT e do Norte em todas as etapas: escolha do equipamento, aquisição, aplicação clínica de ultrassom e acompanhamento pós-venda.',
    items: [
      ['Consultoria na escolha', 'Avaliamos os exames que você faz, o volume de pacientes e o orçamento para indicar o equipamento e a configuração certos, sem pagar por recursos que não vai usar.'],
      ['Aplicação clínica de ultrassom', 'Nossas especialistas em aplicação clínica treinam a sua equipe no uso do ultrassom, para tirar o máximo de cada exame desde o primeiro dia.'],
      ['Projetos de imagem', 'Para tomografia, ressonância e raio-X, avaliamos com você o prazo, o local e a infraestrutura de energia, e acompanhamos o projeto junto ao Site Planning da GE até a instalação.'],
      ['Care+', 'Depois da compra, nossa equipe de pós-venda mantém contato periódico com a sua clínica para acompanhar o equipamento e apoiar no que for preciso.']
    ]
  },
  cta: {
    title: 'Fale com nossos especialistas',
    text: 'Tire dúvidas sobre equipamentos, propostas, aplicação clínica e suporte técnico. Nossa equipe indica a solução certa para a sua clínica ou hospital.'
  }
};

export const whatsappLink = (text = site.contact.whatsappDefaultText) =>
  `https://wa.me/${site.contact.whatsappNumber}?text=${encodeURIComponent(text)}`;
