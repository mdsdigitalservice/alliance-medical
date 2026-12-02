import { site, whatsappLink } from '../content/site.mjs';
import { categories } from '../content/categories.mjs';
import { products, bySlug } from '../content/products.mjs';
import { layout, esc, icons, waButton, button } from '../components/ui.mjs';

const r = '';
const prodHref = (slug) => `produtos/${slug}.html`;

function hero() {
  const p = bySlug['revolution-apex'];
  return `
<section class="hero">
  <div class="hero__grid" aria-hidden="true"></div>
  <div class="wrap hero__in">
    <div class="hero__copy">
      <p class="eyebrow reveal">GE HealthCare · MT, AC, RO, AM, RR, PA e AP</p>
      <h1 class="reveal" style="--d:.06s">${esc(site.headline)}</h1>
      <p class="lead reveal" style="--d:.12s">${esc(site.lead)}</p>
      <div class="hero__cta reveal" style="--d:.18s">
        ${waButton('Falar no WhatsApp')}
        ${button({ href: '#destaques', label: 'Ver equipamentos', variant: 'ghost' })}
      </div>
    </div>
    <div class="hero__visual reveal" style="--d:.1s">
      <div class="hero__ring" aria-hidden="true"></div>
      <img class="hero__img" src="${p.images[0].src}" alt="${esc(p.images[0].alt)}" width="1200" height="1200" fetchpriority="high">
      <a class="chip chip--a" href="${prodHref(p.slug)}"><small>${esc(p.category)}</small><strong>${esc(p.name)}</strong>${icons.arrow}</a>
      <a class="chip chip--b" href="${prodHref('vscan-air')}"><small>Ultrassom</small><strong>Vscan Air™</strong>${icons.arrow}</a>
    </div>
  </div>
</section>
<section class="facts" aria-label="Destaques da Alliance Medical">
  <ul class="wrap facts__in">
    <li><strong>7 estados</strong><span>MT, AC, RO, AM, RR, PA e AP</span></li>
    <li><strong>Aplicação clínica</strong><span>Treinamento da equipe em ultrassom</span></li>
    <li><strong>Care+</strong><span>Acompanhamento pós-venda</span></li>
    <li><strong>${esc(site.contact.phone)}</strong><span>Atendimento comercial</span></li>
  </ul>
</section>`;
}

function categoryCard(c, i) {
  const p = c.product ? bySlug[c.product] : null;
  const href = p ? prodHref(p.slug) : whatsappLink(`Olá, tenho interesse em ${c.name} e gostaria de falar com um especialista.`);
  const cta = p ? `Ver ${p.name}` : 'Consultar um especialista';
  return `
<a class="cat reveal" style="--d:${(i % 3) * 0.07}s" href="${esc(href)}"${p ? '' : ' target="_blank" rel="noopener"'}>
  <div class="cat__img"><img src="${c.image}" alt="" loading="lazy" width="600" height="600"></div>
  <div class="cat__body">
    <h3>${esc(c.name)}</h3>
    <p>${esc(c.text)}</p>
    <span class="cat__cta">${esc(cta)}${icons.arrow}</span>
  </div>
</a>`;
}

function solutions() {
  return `
<section class="sec" id="solucoes">
  <div class="wrap">
    <header class="sec__head reveal">
      <p class="eyebrow">Soluções por modalidade</p>
      <h2>Diagnóstico por imagem para cada rotina clínica</h2>
      <p>Portfólio GE HealthCare, do raio-X e do ultrassom à tomografia e à ressonância magnética.</p>
    </header>
    <div class="cats">${categories.map(categoryCard).join('')}</div>
  </div>
</section>`;
}

function featured() {
  const card = (p, i) => `
<article class="pcard reveal" style="--d:${i * 0.08}s">
  <a class="pcard__stage" href="${prodHref(p.slug)}" tabindex="-1" aria-hidden="true">
    <img src="${p.images[0].src}" alt="" loading="lazy" width="800" height="800">
  </a>
  <div class="pcard__body">
    <p class="tag">${esc(p.category)}</p>
    <h3><a href="${prodHref(p.slug)}">${esc(p.name)}</a></h3>
    <p class="pcard__tag">${esc(p.tagline)}</p>
    <ul class="ticks">${p.cardPoints.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>
    <a class="link" href="${prodHref(p.slug)}">Ver detalhes ${icons.arrow}</a>
  </div>
</article>`;
  return `
<section class="sec sec--tint" id="destaques">
  <div class="wrap">
    <header class="sec__head reveal">
      <p class="eyebrow">Equipamentos em destaque</p>
      <h2>Tecnologia GE HealthCare, com suporte local</h2>
      <p>Uma amostra do catálogo: três equipamentos de categorias diferentes, com informações do site atual da Alliance Medical.</p>
    </header>
    <div class="pcards">${products.map(card).join('')}</div>
  </div>
</section>`;
}

function about() {
  const a = site.about;
  return `
<section class="sec sec--dark about" id="sobre">
  <div class="about__glow" aria-hidden="true"></div>
  <div class="wrap about__in">
    <div class="about__main reveal">
      <p class="eyebrow eyebrow--light">Sobre a Alliance Medical</p>
      <h2>${esc(a.purpose)}</h2>
      <p class="about__lead">${esc(a.intro)}</p>
      <p>${esc(a.journey)}</p>
      <p>${esc(a.portfolio)}</p>
    </div>
    <ul class="values">
      ${a.values.map(([t, d], i) => `<li class="reveal" style="--d:${i * 0.07}s"><span>0${i + 1}</span><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}
    </ul>
  </div>
</section>`;
}

function services() {
  const s = site.services;
  return `
<section class="sec" id="servicos">
  <div class="wrap services">
    <header class="sec__head sec__head--left reveal">
      <p class="eyebrow">Serviços e suporte</p>
      <h2>${esc(s.title)}</h2>
      <p>${esc(s.intro)}</p>
      <div class="services__cta">${waButton('Falar com um especialista', undefined, 'primary')}</div>
    </header>
    <ol class="steps">
      ${s.items.map(([t, d], i) => `<li class="reveal" style="--d:${i * 0.07}s"><span class="steps__n">${i + 1}</span><div><h3>${esc(t)}</h3><p>${esc(d)}</p></div></li>`).join('')}
    </ol>
  </div>
</section>`;
}

function contact() {
  const c = site.contact;
  return `
<section class="cta" id="contato">
  <div class="cta__bg" aria-hidden="true"></div>
  <div class="wrap cta__in reveal">
    <div>
      <p class="eyebrow eyebrow--light">Contato</p>
      <h2>${esc(site.cta.title)}</h2>
      <p>${esc(site.cta.text)}</p>
    </div>
    <div class="cta__actions">
      ${waButton('Falar no WhatsApp', undefined, 'light')}
      <a class="cta__line" href="${c.phoneHref}"><small>Ligue</small><strong>${esc(c.phone)}</strong></a>
      <a class="cta__line" href="mailto:${c.email}"><small>E-mail</small><strong>${esc(c.email)}</strong></a>
    </div>
  </div>
</section>`;
}

export function homePage() {
  return layout({
    title: site.title,
    description: site.description,
    r,
    isHome: true,
    path: '',
    bodyClass: 'home',
    body: [hero(), solutions(), featured(), about(), services(), contact()].join('\n')
  });
}
