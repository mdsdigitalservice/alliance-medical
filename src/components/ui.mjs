// Componentes de interface: funções puras que devolvem HTML. `r` = prefixo relativo até a raiz
// ('' na home, '../' nas páginas de produto) para que o site abra também por duplo clique.
import { readFileSync } from 'node:fs';
import { site, whatsappLink } from '../content/site.mjs';
import { utilityLinks, specialties, solutionsMenu } from '../content/nav.mjs';
import { products } from '../content/products.mjs';

export const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const arrow = `<svg class="ico" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11m0 0-4.5-4.5M15 10l-4.5 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const wa = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2a9.9 9.9 0 0 0-8.46 15.04L2 22l5.1-1.55A9.9 9.9 0 1 0 12.04 2Zm0 18.1a8.2 8.2 0 0 1-4.18-1.14l-.3-.18-3.03.92.97-2.95-.2-.31a8.2 8.2 0 1 1 6.74 3.66Zm4.5-6.14c-.25-.12-1.46-.72-1.69-.8-.23-.09-.39-.12-.56.12-.16.25-.64.8-.78.97-.15.16-.29.18-.54.06a6.7 6.7 0 0 1-3.3-2.88c-.25-.43.25-.4.72-1.33.08-.16.04-.3-.02-.42-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.41-.56-.42h-.47c-.16 0-.43.06-.65.3-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.16 1.75 2.67 4.24 3.75 1.57.68 2.19.74 2.98.62.48-.07 1.46-.6 1.67-1.18.2-.58.2-1.07.14-1.18-.06-.1-.23-.16-.47-.28Z"/></svg>`;

export const icons = { arrow, wa };

export const button = ({ href, label, variant = 'primary', icon = 'arrow', external = false }) =>
  `<a class="btn btn--${variant}" href="${esc(href)}"${external ? ' target="_blank" rel="noopener"' : ''}><span>${esc(label)}</span>${icon === 'wa' ? wa : icon === 'arrow' ? arrow : ''}</a>`;

export const waButton = (label = 'Falar com um especialista', text, variant = 'primary') =>
  button({ href: whatsappLink(text), label, variant, icon: 'wa', external: true });

// Ícones oficiais (src/content/icons/*.svg), inline para herdar a cor do texto no hover/ativo.
const iconDir = new URL('../content/icons/', import.meta.url);
const scIcon = (k) => {
  const svg = readFileSync(new URL(`${k}.svg`, iconDir), 'utf8')
    .replace(/\sstyle="[^"]*"/g, '')
    .replace(/\s(id|data-name)="[^"]*"/g, '')
    .replace('<svg ', '<svg class="sc__ico" aria-hidden="true" focusable="false" fill="currentColor" ');
  return svg;
};
const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="m4 2 4 4-4 4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const searchIco = '<svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';

export function header(r, current = '') {
  const home = `${r}index.html`;
  const link = (it) => {
    if (it.local) return `<a href="${r}${it.local}"${it.local === 'index.html' && current === 'home' ? ' aria-current="page"' : ''}>${esc(it.label)}</a>`;
    if (it.product) return `<a href="${r}produtos/${it.product}.html">${esc(it.label)}</a>`;
    return `<a href="${esc(it.href)}" target="_blank" rel="noopener">${esc(it.label)}</a>`;
  };
  const searchItems = products
    .map((p) => `<a href="${r}produtos/${p.slug}.html" data-q="${esc((p.name + ' ' + p.category).toLowerCase())}" data-category="${esc(p.category)}" hidden>${esc(p.name)}</a>`)
    .join('');
  return `
<header class="ah" id="topo">
  <div class="masthead wrap">
    <a class="brand" href="${home}" aria-label="Alliance Medical, início">
      <img src="${r}images/brand/alliance-medical.svg" alt="Alliance Medical" width="575" height="134">
    </a>
    <nav class="utility" id="utility" aria-label="Navegação principal">
      ${utilityLinks.map(link).join('')}
    </nav>
    <form class="catalog-search" id="busca-form" role="search" onsubmit="return false">
      <label for="busca">${searchIco}<span class="sr">Buscar equipamentos</span></label>
      <input id="busca" type="search" placeholder="Digite o nome do produto que procura!" autocomplete="off" aria-controls="resultados">
      <div class="results" id="resultados" hidden>${searchItems}<p class="results__empty" hidden>Nenhum equipamento encontrado.</p></div>
    </form>
    <button class="icon-btn search-toggle" type="button" aria-label="Buscar equipamentos" aria-expanded="false" aria-controls="busca-form">${searchIco}</button>
    <button class="icon-btn burger" type="button" aria-expanded="false" aria-controls="utility" aria-label="Abrir menu"><span></span><span></span></button>
  </div>

  <div class="scrim" id="scrim" hidden></div>
  <div class="band">
    <nav class="shortcuts wrap" aria-label="Navegação por assunto">
      <button class="sc sc--btn" type="button" id="sol-btn" aria-expanded="false" aria-controls="mega">${scIcon('solucoes')}<span>Soluções</span></button>
      <a class="sc" href="${home}#servicos">${scIcon('servicos')}<span>Serviços</span></a>
      <div class="spec">
        <button class="sc sc--btn" type="button" id="spec-btn" aria-expanded="false" aria-controls="spec-menu">${scIcon('especialidades')}<span>Especialidades</span></button>
        <div class="spec__menu" id="spec-menu" hidden>${specialties.map(link).join('')}</div>
      </div>
      <a class="sc" href="${home}#contato">${scIcon('suporte')}<span>Suporte</span></a>
    </nav>
    <div class="mega" id="mega" hidden>
      <div class="mega__top"><span class="mega__handle" aria-hidden="true"></span><strong>Soluções</strong><button class="mega__close" type="button" aria-label="Fechar">×</button></div>
      <div class="mega__in wrap">
        <ul class="mega__groups" role="tablist" aria-label="Categorias">
          ${solutionsMenu.map((g, i) => `<li><button type="button" role="tab" class="mega__group" data-g="${i}" aria-selected="${i === 0}">${esc(g.label)}${chev}</button></li>`).join('')}
        </ul>
        ${solutionsMenu.map((g, i) => `<ul class="mega__items" role="tabpanel" data-p="${i}"${i ? ' hidden' : ''}>${g.items.map((it) => `<li>${link(it)}</li>`).join('')}</ul>`).join('')}
      </div>
    </div>
  </div>
</header>
`;
}

export function footer(r) {
  const c = site.contact;
  return `
<footer class="footer">
  <div class="wrap footer__grid">
    <div class="footer__brand">
      <img src="${r}images/brand/alliance-medical-branco.svg" alt="Alliance Medical" width="575" height="134" loading="lazy">
      <p>Distribuidor autorizado GE HealthCare em MT, AC, RO, AM, RR, PA e AP.</p>
      <a class="wa-btn" href="${esc(whatsappLink())}" target="_blank" rel="noopener">${wa}<span>Falar no WhatsApp</span></a>
      <ul class="social">${site.social.map((s) => `<li><a href="${esc(s.href)}" target="_blank" rel="noopener">${esc(s.label)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h3>Contato</h3>
      <ul class="flist">
        <li><a href="${c.phoneHref}">${esc(c.phone)}</a></li>
        <li><a href="mailto:${c.email}">${esc(c.email)}</a></li>
        <li><a href="${esc(whatsappLink())}" target="_blank" rel="noopener">WhatsApp</a></li>
      </ul>
    </div>
    <div>
      <h3>Endereço</h3>
      <address>${c.address.map(esc).join('<br>')}</address>
      <a class="flink" href="${esc(c.mapsUrl)}" target="_blank" rel="noopener">Ver no mapa</a>
    </div>
    <div>
      <h3>Onde atendemos</h3>
      <ul class="states">${site.states.map(([uf, n]) => `<li title="${n}">${uf}</li>`).join('')}</ul>
    </div>
  </div>
  <div class="wrap footer__legal">
    <ul>${site.legal.map((l) => `<li><a href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a></li>`).join('')}</ul>
    <p>Alliance Medical – CNPJ ${c.cnpj} – Cuiabá-MT – ${new Date().getFullYear()} Todos os Direitos Reservados.</p>  </div>
</footer>`;
}

export function layout({ title, description, r, body, bodyClass = '', isHome = false, extra = '', path = '', ogImage = 'images/og-home.jpg' }) {
  const abs = (p) => site.publicUrl + p;
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="robots" content="noindex, nofollow">
<meta name="theme-color" content="#3474c2">
<link rel="canonical" href="${esc(abs(path))}">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:site_name" content="Alliance Medical">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${esc(abs(path))}">
<meta property="og:image" content="${esc(abs(ogImage))}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${esc(abs(ogImage))}">
<link rel="icon" href="${r}images/brand/favicon-32.png" type="image/png" sizes="32x32">
<link rel="icon" href="${r}images/brand/favicon-192.png" type="image/png" sizes="192x192">
<link rel="apple-touch-icon" href="${r}images/brand/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Sora:wght@500;600;700&family=Source+Sans+3:wght@400;500;600;700&display=swap">
<link rel="stylesheet" href="${r}assets/styles.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="${bodyClass}">
<a class="skip" href="#conteudo">Ir para o conteúdo</a>
${header(r, bodyClass.includes('home') ? 'home' : '')}
<main id="conteudo">
${body}
</main>
${footer(r)}
${extra}
<script src="${r}assets/main.js" defer></script>
</body>
</html>
`;
}
