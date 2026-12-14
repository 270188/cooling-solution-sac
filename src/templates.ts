import { COMPANY, SOCIAL, SERVICES, SLIDES, GALLERY, STEPS, FAQ, type Service } from './data';
import { icon } from './icons';
import { LANDINGS, WHY, landingBySlug, type Landing } from './landings';

// ── Utilidades ───────────────────────────────────────────────
export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export const waLink = (msg: string) =>
  `https://wa.me/${COMPANY.phoneIntl}?text=${encodeURIComponent(msg)}`;

const socials = (cls = '') => `
<ul class="social ${cls}" aria-label="Redes sociales">
  ${SOCIAL.map((r) => `<li><a href="${r.url}" target="_blank" rel="noopener noreferrer" aria-label="${r.name} de ${esc(COMPANY.name)}" title="${r.name}">${icon(r.icon, 18)}</a></li>`).join('')}
</ul>`;

export const NAV = [
  { href: '#inicio', label: 'Inicio' },
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#proyectos', label: 'Proyectos' },
  { href: '#faq', label: 'Preguntas' },
  { href: '#contacto', label: 'Contacto' },
];

const mapsQuery = encodeURIComponent(`Calle Tarapacá 155, Miraflores, Lima, Perú`);

// ── Plantillas ───────────────────────────────────────────────
const header = (base = '') => `
<header class="nav${base ? ' is-scrolled' : ''}" id="nav">
  <div class="container nav__inner">
    <a href="${base || ''}#inicio" class="brand" aria-label="${esc(COMPANY.name)} — inicio">
      <span class="brand__mark">${icon('snow', 22)}</span>
      <span class="brand__text">Cooling<span>Solution</span> <small>SAC</small></span>
    </a>
    <nav aria-label="Principal">
      <ul class="nav__links" id="nav-links">
        ${NAV.map((n) => `<li><a href="${base}${n.href}">${n.label}</a></li>`).join('')}
        <li><a href="/mantenimiento-aire-acondicionado-empresas/" class="nav__biz">Empresas</a></li>
        <li class="nav__cta-mobile"><a class="btn btn--primary" href="${waLink('Hola Cooling Solution, quisiera una cotización.')}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 18)} Cotizar por WhatsApp</a></li>
        <li class="nav__cta-mobile">${socials('social--menu')}</li>
      </ul>
    </nav>
    ${socials('social--nav')}
    <a class="btn btn--primary nav__cta" href="tel:+${COMPANY.phoneIntl}">${icon('phone', 16)} ${COMPANY.phoneDisplay}</a>
    <button class="nav__toggle" id="nav-toggle" aria-label="Abrir menú" aria-expanded="false" aria-controls="nav-links">
      <span></span><span></span><span></span>
    </button>
  </div>
</header>`;

const hero = () => `
<section class="hero" id="inicio" aria-roledescription="carrusel" aria-label="Servicios destacados">
  <div class="hero__track" id="hero-track">
    ${SLIDES.map((s, i) => `
      <article class="slide${i === 0 ? ' is-active' : ''}" role="group" aria-roledescription="diapositiva" aria-label="${i + 1} de ${SLIDES.length}" ${i === 0 ? '' : 'aria-hidden="true"'}>
        <img class="slide__img" src="${s.image}" alt="" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" />
        <div class="slide__shade"></div>
        <div class="container slide__content">
          <p class="eyebrow">${esc(s.eyebrow)}</p>
          <h${i === 0 ? '1' : '2'} class="slide__title">${esc(s.title)}</h${i === 0 ? '1' : '2'}>
          <p class="slide__text">${esc(s.text)}</p>
          <div class="slide__actions">
            <a class="btn btn--light" href="${s.cta.href}" tabindex="${i === 0 ? 0 : -1}">${esc(s.cta.label)}</a>
            <a class="btn btn--ghost" href="${waLink(`Hola, me interesa: ${s.eyebrow}.`)}" target="_blank" rel="noopener noreferrer" tabindex="${i === 0 ? 0 : -1}">${icon('whatsapp', 18)} WhatsApp</a>
          </div>
        </div>
      </article>`).join('')}
  </div>
  <div class="container hero__controls">
    <div class="hero__dots" role="tablist" aria-label="Elegir diapositiva">
      ${SLIDES.map((s, i) => `<button role="tab" class="dot${i === 0 ? ' is-active' : ''}" aria-label="Ir a: ${esc(s.eyebrow)}" aria-selected="${i === 0}" data-i="${i}"><span></span></button>`).join('')}
    </div>
    <div class="hero__arrows">
      <button class="arrow" id="hero-prev" aria-label="Diapositiva anterior">${icon('arrowL', 20)}</button>
      <button class="arrow" id="hero-pause" aria-label="Pausar carrusel" aria-pressed="false"><span class="pause-ico"></span></button>
      <button class="arrow" id="hero-next" aria-label="Diapositiva siguiente">${icon('arrowR', 20)}</button>
    </div>
  </div>
</section>`;

const strip = () => `
<section class="strip" aria-label="Lista de servicios">
  <div class="container strip__inner">
    ${SERVICES.map((s) => `<a href="#${s.id}" class="strip__item">${icon(s.icon, 18)}<span>${esc(s.title.replace('Instalación de ', '').replace(/^\w/, (c) => c.toUpperCase()))}</span></a>`).join('')}
  </div>
</section>`;

const serviceCard = (s: Service) => `
<article class="card reveal" id="${s.id}">
  <div class="card__media">
    <img src="${s.image}" alt="${esc(s.title)} — Cooling Solution SAC" loading="lazy" decoding="async" width="900" height="600" data-icon="${s.icon}" />
    <span class="card__icon">${icon(s.icon, 22)}</span>
  </div>
  <div class="card__body">
    <h3>${esc(s.title)}</h3>
    <p>${esc(s.summary)}</p>
    <div class="card__actions">
      <button class="link-btn" data-service="${s.id}" aria-haspopup="dialog">Ver detalle ${icon('arrowR', 16)}</button>
      <a class="link-btn link-btn--wa" href="${waLink(`Hola, quisiera cotizar: ${s.title}.`)}" target="_blank" rel="noopener noreferrer" aria-label="Cotizar ${esc(s.title)} por WhatsApp">${icon('whatsapp', 16)} Cotizar</a>
    </div>
  </div>
</article>`;

const services = () => `
<section class="section" id="servicios">
  <div class="container">
    <header class="section__head reveal">
      <p class="eyebrow eyebrow--dark">Servicios integrales</p>
      <h2>Todo lo que tu espacio necesita, con un solo equipo.</h2>
      <p class="lead">Climatización, refrigeración, carpintería en melamine, drywall, electricidad, gasfitería y acabados en cerámicos y porcelanatos.</p>
    </header>
    <div class="grid">${SERVICES.map(serviceCard).join('')}</div>
  </div>
</section>`;

const about = () => `
<section class="section section--tint" id="nosotros">
  <div class="container about">
    <div class="about__media reveal">
      <img src="${GALLERY[0].image}" alt="Técnico de Cooling Solution SAC instalando un equipo en altura" loading="lazy" decoding="async" />
      <div class="about__badge"><strong>+9</strong><span>especialidades<br/>en un solo lugar</span></div>
    </div>
    <div class="about__text reveal">
      <p class="eyebrow eyebrow--dark">Nosotros</p>
      <h2>Trabajo prolijo, plazos claros y garantía en cada servicio.</h2>
      <p class="lead">En <strong>${esc(COMPANY.name)}</strong> resolvemos las necesidades técnicas de hogares, negocios y empresas de Lima. Coordinamos varios oficios en un mismo proyecto para que tú solo te ocupes del resultado.</p>
      <ul class="checks">
        ${['Técnicos especializados por oficio', 'Presupuesto detallado antes de empezar', 'Materiales de calidad y garantía escrita', 'Atención a hogares, comercios y empresas'].map((t) => `<li>${icon('check', 18)} ${t}</li>`).join('')}
      </ul>
      <ol class="steps">
        ${STEPS.map((s, i) => `<li><span class="steps__n">0${i + 1}</span><div><h3>${esc(s.title)}</h3><p>${esc(s.text)}</p></div></li>`).join('')}
      </ol>
    </div>
  </div>
</section>`;

const gallery = () => `
<section class="section" id="proyectos">
  <div class="container">
    <header class="section__head reveal">
      <p class="eyebrow eyebrow--dark">Proyectos</p>
      <h2>Ambientes que hablan por nosotros.</h2>
    </header>
    <div class="gallery">
      ${GALLERY.map((g, i) => `
        <button class="gallery__item reveal" data-g="${i}" aria-label="Ampliar imagen: ${esc(g.caption)}">
          <img src="${g.image}" alt="${esc(g.caption)}" loading="lazy" decoding="async" />
          <span>${esc(g.caption)}</span>
        </button>`).join('')}
    </div>
  </div>
</section>`;

const faq = () => `
<section class="section section--tint" id="faq">
  <div class="container faq">
    <header class="section__head section__head--left reveal">
      <p class="eyebrow eyebrow--dark">Preguntas frecuentes</p>
      <h2>Resolvemos tus dudas.</h2>
      <p class="lead">¿No encuentras tu respuesta? Escríbenos y te contestamos en minutos.</p>
      <a class="btn btn--primary" href="${waLink('Hola, tengo una consulta.')}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 18)} Hacer una consulta</a>
    </header>
    <div class="faq__list reveal">
      ${FAQ.map((f, i) => `
        <details ${i === 0 ? 'open' : ''}>
          <summary>${esc(f.q)}<span class="faq__plus" aria-hidden="true"></span></summary>
          <p>${esc(f.a)}</p>
        </details>`).join('')}
    </div>
  </div>
</section>`;

const contact = () => `
<section class="section contact" id="contacto">
  <div class="container contact__grid">
    <div class="reveal">
      <p class="eyebrow">Contacto</p>
      <h2>Pide tu cotización sin compromiso.</h2>
      <ul class="contact__info">
        <li>${icon('phone', 20)}<div><span>Teléfono / WhatsApp</span><a href="tel:+${COMPANY.phoneIntl}">${COMPANY.phoneDisplay}</a></div></li>
        <li>${icon('pin', 20)}<div><span>Dirección</span><a href="https://www.google.com/maps/search/?api=1&query=${mapsQuery}" target="_blank" rel="noopener noreferrer">${esc(COMPANY.address)}<br/>${esc(COMPANY.city)}</a></div></li>
        <li>${icon('clock', 20)}<div><span>Horario</span><p>${esc(COMPANY.hours)}</p></div></li>
      </ul>
      <p class="social__label">Síguenos</p>
      ${socials('social--contact')}
      <div class="map">
        <iframe title="Ubicación de Cooling Solution SAC en Miraflores, Lima" src="https://www.google.com/maps?q=${mapsQuery}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
      <a class="btn btn--ghost map__link" href="https://www.google.com/maps/search/?api=1&query=${mapsQuery}" target="_blank" rel="noopener noreferrer">${icon('pin', 18)} Abrir en Google Maps</a>
    </div>
    <form class="form reveal" id="quote-form" novalidate>
      <h3>Solicitar cotización</h3>
      <p class="form__hint">Al enviar se abrirá WhatsApp con tu mensaje listo.</p>
      <div class="field">
        <label for="f-name">Nombre completo</label>
        <input id="f-name" name="name" autocomplete="name" required minlength="3" maxlength="60" />
        <small class="field__err" aria-live="polite"></small>
      </div>
      <div class="field">
        <label for="f-phone">Celular</label>
        <input id="f-phone" name="phone" type="tel" inputmode="numeric" autocomplete="tel" required pattern="9\\d{8}" maxlength="9" placeholder="9XXXXXXXX" />
        <small class="field__err" aria-live="polite"></small>
      </div>
      <div class="field">
        <label for="f-service">Servicio</label>
        <select id="f-service" name="service" required>
          <option value="">Selecciona un servicio</option>
          ${SERVICES.map((s) => `<option value="${esc(s.title)}">${esc(s.title)}</option>`).join('')}
        </select>
        <small class="field__err" aria-live="polite"></small>
      </div>
      <div class="field">
        <label for="f-district">Distrito</label>
        <input id="f-district" name="district" autocomplete="address-level2" maxlength="40" placeholder="Ej. Miraflores" />
      </div>
      <div class="field">
        <label for="f-msg">Cuéntanos qué necesitas</label>
        <textarea id="f-msg" name="message" rows="4" required minlength="10" maxlength="600"></textarea>
        <small class="field__err" aria-live="polite"></small>
      </div>
      <button class="btn btn--primary btn--block" type="submit">${icon('whatsapp', 18)} Enviar por WhatsApp</button>
      <p class="form__status" id="form-status" role="status" hidden></p>
    </form>
  </div>
</section>`;

const footer = (base = '') => `
<footer class="footer">
  <div class="container footer__inner">
    <div>
      <a href="${base}#inicio" class="brand brand--light"><span class="brand__mark">${icon('snow', 22)}</span><span class="brand__text">Cooling<span>Solution</span> <small>SAC</small></span></a>
      <p>Servicios integrales para hogares y empresas en Lima.</p>
      ${socials('social--footer')}
    </div>
    <div>
      <h4>Servicios</h4>
      <ul>${SERVICES.slice(0, 5).map((s) => `<li><a href="${base}#${s.id}">${esc(s.title)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h4>Empresas</h4>
      <ul>${LANDINGS.map((l) => `<li><a href="/${l.slug}/">${esc(l.label)}</a></li>`).join('')}</ul>
    </div>
    <div>
      <h4>Contacto</h4>
      <ul>
        <li><a href="tel:+${COMPANY.phoneIntl}">${COMPANY.phoneDisplay}</a></li>
        <li>${esc(COMPANY.address)}</li>
        <li>${esc(COMPANY.city)}</li>
      </ul>
    </div>
  </div>
  <div class="container footer__bottom">
    <p>© ${new Date().getFullYear()} ${esc(COMPANY.name)}. Todos los derechos reservados.</p>
    <p class="footer__credit">Esta página fue desarrollada por <strong>Angela Valeria Ruiz Leon</strong> · Desarrolladora de software · Cel. <a href="https://wa.me/51990073634" target="_blank" rel="noopener noreferrer">990 073 634</a></p>
  </div>
</footer>`;

const floating = () => `
<a class="fab-wa" href="${waLink('Hola Cooling Solution, quisiera información sobre sus servicios.')}" target="_blank" rel="noopener noreferrer" aria-label="Escríbenos por WhatsApp al ${COMPANY.phoneDisplay}">
  ${icon('whatsapp', 30)}
  <span class="fab-wa__tip">¿Hablamos? Escríbenos</span>
</a>
<button class="fab-top" id="to-top" aria-label="Volver arriba">${icon('up', 20)}</button>
<dialog class="modal" id="service-modal" aria-labelledby="modal-title"></dialog>
<dialog class="lightbox" id="lightbox" aria-label="Imagen ampliada"></dialog>`;

const business = () => `
<section class="section biz" id="empresas" aria-labelledby="biz-title">
  <div class="container">
    <header class="section__head reveal">
      <p class="eyebrow eyebrow--dark">Soluciones para empresas</p>
      <h2 id="biz-title">Climatización para negocios que no pueden detenerse.</h2>
      <p class="lead">Mantenimiento programado, documentos de seguridad para centros comerciales, ficha técnica por equipo y factura electrónica.</p>
    </header>
    <div class="biz__grid">
      ${LANDINGS.filter((l) => l.slug !== 'mantenimiento-aire-acondicionado-empresas').map((l) => `
        <a class="biz__card reveal" href="/${l.slug}/">
          <span class="biz__eyebrow">${esc(l.eyebrow)}</span>
          <strong>${esc(l.label)}</strong>
          <span class="biz__more">Ver solución ${icon('arrowR', 16)}</span>
        </a>`).join('')}
    </div>
    <p class="biz__cta reveal"><a class="btn btn--primary" href="/mantenimiento-aire-acondicionado-empresas/">Ver servicio para empresas ${icon('arrowR', 16)}</a></p>
  </div>
</section>`;

/** HTML completo de la página. Se usa en el build (prerender para SEO) y en el navegador. */
export const renderPage = () =>
  `${header()}<main id="main">${hero()}${strip()}${services()}${business()}${about()}${gallery()}${faq()}${contact()}</main>${footer()}${floating()}`;

// ── Páginas para empresas ────────────────────────────────────
const landingMain = (l: Landing) => `
<nav class="crumbs container" aria-label="Ruta"><ol>
  <li><a href="/">Inicio</a></li>
  ${l.slug !== 'mantenimiento-aire-acondicionado-empresas' ? '<li><a href="/mantenimiento-aire-acondicionado-empresas/">Empresas</a></li>' : ''}
  <li aria-current="page">${esc(l.label)}</li>
</ol></nav>
<section class="lp-hero">
  <div class="container lp-hero__grid">
    <div class="lp-hero__text">
      <p class="eyebrow eyebrow--dark">${esc(l.eyebrow)}</p>
      <h1>${esc(l.h1)}</h1>
      <p class="lead">${esc(l.intro)}</p>
      <div class="lp-hero__cta">
        <a class="btn btn--primary" href="${waLink(`Hola Cooling Solution, quisiera una propuesta: ${l.label}.`)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 18)} Solicitar propuesta</a>
        <a class="btn btn--outline" href="tel:+${COMPANY.phoneIntl}">${icon('phone', 16)} ${COMPANY.phoneDisplay}</a>
      </div>
    </div>
    <figure class="lp-hero__media"><img src="${l.image}" alt="${esc(l.imageAlt)}" width="900" height="675" fetchpriority="high" decoding="async" /></figure>
  </div>
</section>
<section class="section section--tint lp-pains">
  <div class="container lp-two">
    <header class="section__head section__head--left reveal">
      <p class="eyebrow eyebrow--dark">¿Le pasa esto?</p>
      <h2>Problemas que resolvemos</h2>
    </header>
    <ul class="checks reveal">${l.pains.map((p) => `<li>${icon('check', 18)} ${esc(p)}</li>`).join('')}</ul>
  </div>
</section>
<section class="section">
  <div class="container">
    <header class="section__head reveal">
      <p class="eyebrow eyebrow--dark">Qué incluye</p>
      <h2>${esc(l.serviceType)}</h2>
    </header>
    <div class="lp-grid">${l.includes.map((x, i) => `<article class="lp-item reveal"><span class="lp-item__n">0${i + 1}</span><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></article>`).join('')}</div>
  </div>
</section>
<section class="section section--tint">
  <div class="container">
    <header class="section__head reveal">
      <p class="eyebrow eyebrow--dark">Por qué Cooling Solution SAC</p>
      <h2>Un proveedor serio para su empresa</h2>
    </header>
    <div class="lp-grid">${WHY.map((x) => `<article class="lp-item reveal"><h3>${esc(x.t)}</h3><p>${esc(x.d)}</p></article>`).join('')}</div>
  </div>
</section>
<section class="section" id="faq">
  <div class="container faq">
    <header class="section__head section__head--left reveal">
      <p class="eyebrow eyebrow--dark">Preguntas frecuentes</p>
      <h2>${esc(l.label)}: preguntas frecuentes</h2>
      <a class="btn btn--primary" href="${waLink(`Hola, tengo una consulta sobre: ${l.label}.`)}" target="_blank" rel="noopener noreferrer">${icon('whatsapp', 18)} Hacer una consulta</a>
    </header>
    <div class="faq__list reveal">
      ${l.faq.map((f, i) => `<details ${i === 0 ? 'open' : ''}><summary>${esc(f.q)}<span class="faq__plus" aria-hidden="true"></span></summary><p>${esc(f.a)}</p></details>`).join('')}
    </div>
  </div>
</section>
<section class="section section--tint">
  <div class="container">
    <header class="section__head reveal"><p class="eyebrow eyebrow--dark">También le puede interesar</p><h2>Otras soluciones para empresas</h2></header>
    <div class="biz__grid biz__grid--3">${l.related.map(landingBySlug).map((r) => `<a class="biz__card reveal" href="/${r.slug}/"><span class="biz__eyebrow">${esc(r.eyebrow)}</span><strong>${esc(r.label)}</strong><span class="biz__more">Ver solución ${icon('arrowR', 16)}</span></a>`).join('')}</div>
  </div>
</section>`;

/** HTML de una página para empresas (se genera en el build). */
export const renderLanding = (l: Landing) =>
  `${header('/')}<main id="main">${landingMain(l)}${contact()}</main>${footer('/')}${floating()}`;
