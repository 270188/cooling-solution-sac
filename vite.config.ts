import { defineConfig, type Plugin } from 'vite';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { renderPage, renderLanding } from './src/templates';
import { COMPANY, SERVICES, FAQ, SITE_URL } from './src/data';
import { LANDINGS, type Landing } from './src/landings';

const BRAND = COMPANY.name;
const DISTRICTS = ['Lima', 'Miraflores', 'San Isidro', 'Surquillo', 'San Borja', 'Santiago de Surco', 'Barranco', 'Lince', 'Jesús María', 'Magdalena del Mar', 'San Miguel', 'La Molina'];
const json = (d: unknown) => `<script type="application/ld+json">${JSON.stringify(d).replace(/</g, '\\u003c')}</script>`;
const attr = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

// ── Datos estructurados (Schema.org) ─────────────────────────
const business = {
  '@context': 'https://schema.org',
  '@type': 'HVACBusiness',
  '@id': `${SITE_URL}/#negocio`,
  name: BRAND,
  legalName: 'Cooling Solution S.A.C.',
  taxID: '20616626524',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.png`,
  logo: `${SITE_URL}/apple-touch-icon.png`,
  slogan: 'Climatización para negocios que no pueden detenerse',
  description:
    'Mantenimiento e instalación de aire acondicionado para empresas y hogares en Lima: oficinas, clínicas, tiendas en centros comerciales y cuartos de servidores. También refrigeración, drywall, electricidad y acabados.',
  telephone: `+${COMPANY.phoneIntl}`,
  priceRange: 'S/ S/ S/',
  currenciesAccepted: 'PEN',
  paymentAccepted: 'Transferencia bancaria, depósito',
  address: { '@type': 'PostalAddress', streetAddress: COMPANY.address, addressLocality: 'Miraflores', addressRegion: 'Lima', addressCountry: 'PE' },
  hasMap: 'https://www.google.com/maps/search/?api=1&query=Calle+Tarapac%C3%A1+155+Miraflores+Lima',
  areaServed: DISTRICTS.map((name) => ({ '@type': 'City', name })),
  knowsAbout: ['Aire acondicionado', 'Mantenimiento preventivo', 'Fan coil', 'Ductos de aire', 'Refrigerante R410A', 'Refrigerante R22', 'Refrigeración comercial', 'Climatización de cuartos de servidores'],
  openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '08:00', closes: '18:00' }],
  contactPoint: { '@type': 'ContactPoint', telephone: `+${COMPANY.phoneIntl}`, contactType: 'sales', areaServed: 'PE', availableLanguage: 'Spanish' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Servicios',
    itemListElement: [
      ...LANDINGS.map((l) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: l.serviceType, description: l.description, url: `${SITE_URL}/${l.slug}/` } })),
      ...SERVICES.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.title, description: s.summary, url: `${SITE_URL}/#${s.id}` } })),
    ],
  },
};
const website = { '@context': 'https://schema.org', '@type': 'WebSite', '@id': `${SITE_URL}/#web`, url: `${SITE_URL}/`, name: BRAND, inLanguage: 'es-PE', publisher: { '@id': `${SITE_URL}/#negocio` } };
const faqLd = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org', '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

const landingLd = (l: Landing) => {
  const url = `${SITE_URL}/${l.slug}/`;
  const crumbs = [{ name: 'Inicio', item: `${SITE_URL}/` }];
  if (l.slug !== 'mantenimiento-aire-acondicionado-empresas') crumbs.push({ name: 'Empresas', item: `${SITE_URL}/mantenimiento-aire-acondicionado-empresas/` });
  crumbs.push({ name: l.label, item: url });
  return [
    business,
    website,
    { '@context': 'https://schema.org', '@type': 'WebPage', '@id': `${url}#pagina`, url, name: l.title, description: l.description, inLanguage: 'es-PE', isPartOf: { '@id': `${SITE_URL}/#web` }, about: { '@id': `${url}#servicio` }, primaryImageOfPage: `${SITE_URL}${l.image}` },
    { '@context': 'https://schema.org', '@type': 'Service', '@id': `${url}#servicio`, name: l.serviceType, serviceType: l.serviceType, description: l.description, url, image: `${SITE_URL}${l.image}`, provider: { '@id': `${SITE_URL}/#negocio` }, areaServed: DISTRICTS.map((name) => ({ '@type': 'City', name })), audience: { '@type': 'BusinessAudience', name: 'Empresas' } },
    { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: c.item })) },
    faqLd(l.faq),
  ];
};

// ── <head> de cada página ────────────────────────────────────
interface Head { title: string; description: string; url: string; image: string; imageAlt: string; type: string; ld: unknown[] }
const seoHead = (h: Head) => `<!--seo:start-->
    <title>${attr(h.title)}</title>
    <meta name="description" content="${attr(h.description)}" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1" />
    <link rel="canonical" href="${h.url}" />
    <link rel="alternate" hreflang="es-PE" href="${h.url}" />
    <link rel="alternate" hreflang="x-default" href="${h.url}" />
    <meta property="og:type" content="${h.type}" />
    <meta property="og:locale" content="es_PE" />
    <meta property="og:site_name" content="${BRAND}" />
    <meta property="og:url" content="${h.url}" />
    <meta property="og:title" content="${attr(h.title)}" />
    <meta property="og:description" content="${attr(h.description)}" />
    <meta property="og:image" content="${h.image}" />
    <meta property="og:image:alt" content="${attr(h.imageAlt)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${attr(h.title)}" />
    <meta name="twitter:description" content="${attr(h.description)}" />
    <meta name="twitter:image" content="${h.image}" />
    ${h.ld.map(json).join('\n    ')}
    <!--seo:end-->`;

const HOME: Head = {
  title: `Aire acondicionado para empresas y hogares en Lima | ${BRAND}`,
  description: 'Mantenimiento e instalación de aire acondicionado en Lima para oficinas, clínicas, tiendas y hogares. Fan coil, ductos y fugas. Personal con SCTR y factura.',
  url: `${SITE_URL}/`,
  image: `${SITE_URL}/og-image.png`,
  imageAlt: `${BRAND}, climatización y servicios integrales en Lima`,
  type: 'website',
  ld: [business, website, faqLd(FAQ)],
};

const landingHead = (l: Landing): Head => ({
  title: `${l.title} | ${BRAND}`,
  description: l.description,
  url: `${SITE_URL}/${l.slug}/`,
  image: `${SITE_URL}${l.image}`,
  imageAlt: l.imageAlt,
  type: 'article',
  ld: landingLd(l),
});

/** Escribe el contenido y el SEO en el HTML al compilar, para que Google lo lea sin ejecutar JavaScript. */
function prerender(): Plugin {
  return {
    name: 'prerender-seo',
    transformIndexHtml: {
      order: 'pre',
      handler(html) {
        return html
          .replace('<!--seo-->', seoHead(HOME))
          .replace('<div id="app"></div>', `<div id="app"><!--app:start-->${renderPage()}<!--app:end--></div>`);
      },
    },
  };
}

/** Genera /<slug>/index.html para cada página de empresas y el sitemap.xml. */
function landingPages(): Plugin {
  let outDir = 'dist';
  return {
    name: 'landing-pages',
    apply: 'build',
    configResolved(c) { outDir = resolve(c.root, c.build.outDir); },
    closeBundle() {
      const base = readFileSync(resolve(outDir, 'index.html'), 'utf8');
      const swap = (html: string, start: string, end: string, value: string) =>
        html.slice(0, html.indexOf(start)) + value + html.slice(html.indexOf(end) + end.length);
      for (const l of LANDINGS) {
        let html = swap(base, '<!--seo:start-->', '<!--seo:end-->', seoHead(landingHead(l)));
        html = swap(html, '<!--app:start-->', '<!--app:end-->', renderLanding(l));
        mkdirSync(resolve(outDir, l.slug), { recursive: true });
        writeFileSync(resolve(outDir, l.slug, 'index.html'), html);
      }
      const today = new Date().toISOString().slice(0, 10);
      const urls = [
        { loc: `${SITE_URL}/`, pr: '1.0', img: `${SITE_URL}/og-image.png` },
        ...LANDINGS.map((l) => ({ loc: `${SITE_URL}/${l.slug}/`, pr: l.slug === 'mantenimiento-aire-acondicionado-empresas' ? '0.9' : '0.8', img: `${SITE_URL}${l.image}` })),
      ];
      writeFileSync(resolve(outDir, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urls.map((u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${u.pr}</priority>
    <image:image><image:loc>${u.img}</image:loc></image:image>
  </url>`).join('\n')}
</urlset>
`);
    },
  };
}

export default defineConfig({
  base: '/',
  plugins: [prerender(), landingPages()],
  build: { target: 'es2020', cssMinify: true },
});
