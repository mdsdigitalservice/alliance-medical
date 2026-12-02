import { site, whatsappLink } from '../content/site.mjs';
import { products } from '../content/products.mjs';
import { layout, esc, icons, waButton } from '../components/ui.mjs';

const r = '../';

export function productPage(p) {
  const msg = `Olá, tenho interesse no ${p.name} (${p.category}) e gostaria de falar com um especialista. Vim do site da Alliance Medical.`;
  const others = products.filter((o) => o.slug !== p.slug);

  const body = `
<nav class="crumbs wrap" aria-label="Você está em">
  <a href="../index.html">Início</a><span>/</span>
  <a href="../index.html#solucoes">Soluções</a><span>/</span>
  <a href="../index.html#destaques">${esc(p.category)}</a><span>/</span>
  <b aria-current="page">${esc(p.name)}</b>
</nav>

<section class="pdp wrap">
  <div class="gallery" data-gallery>
    <div class="gallery__main">
      <img id="gmain" src="../${p.images[0].src}" alt="${esc(p.images[0].alt)}" width="1200" height="1200" fetchpriority="high">
    </div>
    <ul class="gallery__thumbs" aria-label="Fotos do equipamento">
      ${p.images
        .map(
          (im, i) => `<li><button type="button" class="thumb" aria-label="Ver foto ${i + 1} de ${p.images.length}" aria-pressed="${i === 0}" data-src="../${im.src}" data-alt="${esc(im.alt)}"><img src="../${im.src}" alt="" loading="lazy" width="160" height="160"></button></li>`
        )
        .join('')}
    </ul>
  </div>

  <div class="pdp__info">
    <p class="tag">${esc(p.category)} · ${esc(p.brand)}</p>
    <h1>${esc(p.name)}</h1>
    <p class="pdp__tagline">${esc(p.tagline)}</p>
    <p class="pdp__sum">${esc(p.summary)}</p>
    <div class="pdp__cta">
      ${waButton('Falar com um especialista', msg)}
      <a class="btn btn--ghost" href="${site.contact.phoneHref}"><span>${esc(site.contact.phone)}</span></a>
    </div>
    <p class="pdp__note">Configuração, disponibilidade e condições comerciais sob consulta com a equipe da Alliance Medical.</p>
  </div>
</section>

<section class="sec sec--tint pdp__sec">
  <div class="wrap">
    <header class="sec__head sec__head--left reveal"><p class="eyebrow">Características</p><h2>O que o ${esc(p.name)} oferece</h2></header>
    <ul class="feats">
      ${p.features.map(([t, d], i) => `<li class="reveal" style="--d:${(i % 3) * 0.06}s"><h3>${esc(t)}</h3><p>${esc(d)}</p></li>`).join('')}
    </ul>
  </div>
</section>

<section class="sec pdp__sec">
  <div class="wrap pdp__two">
    <div class="reveal">
      <p class="eyebrow">Sobre o equipamento</p>
      <h2>Descrição</h2>
      ${p.description.map((t) => `<p class="prose">${esc(t)}</p>`).join('')}
      <p class="src">Informações da página do produto no site atual da Alliance Medical: <a href="${esc(p.sourceUrl)}" target="_blank" rel="noopener">ver original</a>.</p>
    </div>
    <div class="reveal" style="--d:.08s">
      <p class="eyebrow">Ficha técnica</p>
      <h2>Especificações</h2>
      <table class="specs">
        <tbody>${p.specs.map(([k, v]) => `<tr><th scope="row">${esc(k)}</th><td>${esc(v)}</td></tr>`).join('')}</tbody>
      </table>
    </div>
  </div>
</section>

<section class="sec sec--tint pdp__sec">
  <div class="wrap">
    <header class="sec__head sec__head--left reveal"><p class="eyebrow">Outros equipamentos</p><h2>Continue explorando</h2></header>
    <div class="more">
      ${others
        .map(
          (o) => `<a class="more__card reveal" href="${o.slug}.html"><div class="more__img"><img src="../${o.images[0].src}" alt="" loading="lazy" width="400" height="400"></div><div><p class="tag">${esc(o.category)}</p><h3>${esc(o.name)}</h3><span class="link">Ver detalhes ${icons.arrow}</span></div></a>`
        )
        .join('')}
    </div>
  </div>
</section>

<section class="cta cta--slim">
  <div class="cta__bg" aria-hidden="true"></div>
  <div class="wrap cta__in">
    <div><h2>Quer saber mais sobre o ${esc(p.name)}?</h2><p>${esc(site.cta.text)}</p></div>
    <div class="cta__actions">${waButton('Falar no WhatsApp', msg, 'light')}<a class="cta__line" href="mailto:${site.contact.email}"><small>E-mail</small><strong>${esc(site.contact.email)}</strong></a></div>
  </div>
</section>

<div class="stickybar" aria-label="Contato rápido">
  <span><small>${esc(p.category)}</small><strong>${esc(p.name)}</strong></span>
  ${waButton('Falar com especialista', msg)}
</div>`;

  return layout({
    title: `${p.name} | ${p.category} | Alliance Medical`,
    description: p.summary,
    r,
    bodyClass: 'product',
    path: `produtos/${p.slug}.html`,
    ogImage: `images/og-${p.slug}.jpg`,
    body
  });
}
