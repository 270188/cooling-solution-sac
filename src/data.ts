// ─────────────────────────────────────────────────────────────
//  Contenido editable del sitio. Cambia textos e imágenes aquí.
//  Para usar fotos propias: colócalas en /public/images y usa
//  rutas como "./images/aire-01.jpg".
// ─────────────────────────────────────────────────────────────

/** Dirección pública del sitio. Cámbiala si usas un dominio propio (también en public/robots.txt). */
export const SITE_URL = 'https://cooling-solution-sac.vercel.app';

export const COMPANY = {
  name: 'Cooling Solution SAC',
  short: 'Cooling Solution',
  phoneDisplay: '990 073 634',
  phoneIntl: '51990073634',
  address: 'Calle Tarapacá 155, Edificio Galia, Dpto. 104',
  city: 'Miraflores, Lima — Perú',
  hours: 'Lunes a sábado · 8:00 a. m. – 6:00 p. m.',
} as const;

// Reemplaza estos enlaces por los perfiles reales de la empresa.
export const SOCIAL = [
  { name: 'Facebook', icon: 'facebook', url: 'https://www.facebook.com/coolingsolutionsac' },
  { name: 'Instagram', icon: 'instagram', url: 'https://www.instagram.com/coolingsolutionsac' },
  { name: 'TikTok', icon: 'tiktok', url: 'https://www.tiktok.com/@coolingsolutionsac' },
] as const;

export type IconName =
  | 'snow' | 'wind' | 'wrench' | 'cabinet' | 'wall' | 'bolt' | 'drop' | 'fridge' | 'tiles';

export interface Service {
  id: string;
  title: string;
  icon: IconName;
  summary: string;
  details: string[];
  image: string;
}

/** Foto propia de la empresa (public/images/obras). */
const obra = (name: string) => `/images/obras/${name}.webp`;

const u = (id: string, w = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=70`;

export const SERVICES: Service[] = [
  {
    id: 'instalacion-aire',
    title: 'Instalación de aire acondicionado',
    icon: 'wind',
    summary: 'Equipos split, piso-techo y cassette para hogares, oficinas y comercios.',
    details: [
      'Evaluación del ambiente y cálculo de BTU',
      'Instalación de tubería de cobre, drenaje y soportes',
      'Vacío del sistema y prueba de funcionamiento',
      'Acabado limpio y orientación de uso',
    ],
    image: obra('fijacion-soporte'),
  },
  {
    id: 'mantenimiento-aire',
    title: 'Mantenimiento de aire acondicionado',
    icon: 'wrench',
    summary: 'Preventivo y correctivo para que tu equipo enfríe mejor y consuma menos.',
    details: [
      'Limpieza de filtros, serpentines y bandeja de drenaje',
      'Medición de presiones y carga de refrigerante',
      'Revisión eléctrica de capacitores y contactores',
      'Diagnóstico de fallas y reparación',
    ],
    image: obra('filtro-mantenimiento'),
  },
  {
    id: 'refrigeracion',
    title: 'Refrigeración',
    icon: 'fridge',
    summary: 'Cámaras, congeladoras, visicoolers y refrigeración comercial.',
    details: [
      'Mantenimiento de cámaras frigoríficas',
      'Reparación de congeladoras y exhibidoras',
      'Cambio de compresores y recarga de gas',
      'Atención a negocios y restaurantes',
    ],
    image: obra('equipo-azotea'),
  },
  {
    id: 'melamine',
    title: 'Muebles de melamine',
    icon: 'cabinet',
    summary: 'Cocinas, closets, centros de entretenimiento y mobiliario de oficina a medida.',
    details: [
      'Diseño a medida según tu espacio',
      'Tableros de melamine de alta resistencia',
      'Herrajes de cierre suave y tapacanto fino',
      'Fabricación e instalación en obra',
    ],
    image: u('photo-1556911220-bff31c812dba'),
  },
  {
    id: 'drywall',
    title: 'Drywall',
    icon: 'wall',
    summary: 'Tabiques, falsos techos, muebles y divisiones rápidas y limpias.',
    details: [
      'Tabiquería y divisiones de ambientes',
      'Falsos techos con iluminación empotrada',
      'Placas resistentes a humedad y fuego',
      'Empastado, lijado y pintura',
    ],
    image: obra('plenum-ductos'),
  },
  {
    id: 'electricidad',
    title: 'Electricidad',
    icon: 'bolt',
    summary: 'Instalaciones eléctricas domiciliarias y comerciales seguras.',
    details: [
      'Cableado, tomacorrientes e iluminación',
      'Tableros eléctricos y llaves termomagnéticas',
      'Pozos a tierra y circuitos para aire acondicionado',
      'Detección y solución de cortocircuitos',
    ],
    image: obra('conexion-electrica'),
  },
  {
    id: 'gasfiteria',
    title: 'Gasfitería',
    icon: 'drop',
    summary: 'Instalación y reparación de redes de agua y desagüe.',
    details: [
      'Detección y reparación de fugas',
      'Instalación de griferías, sanitarios y termas',
      'Destape de desagües',
      'Redes de agua fría y caliente',
    ],
    image: u('photo-1585704032915-c3400ca199e7'),
  },
  {
    id: 'ceramicos-porcelanatos',
    title: 'Instalación de cerámicos y porcelanatos',
    icon: 'tiles',
    summary: 'Pisos y paredes con nivelación precisa, juntas parejas y acabado impecable.',
    details: [
      'Nivelación de contrapiso y preparación de superficie',
      'Instalación de cerámicos, porcelanatos y formatos grandes',
      'Cortes a medida, zócalos y enchapes de baño y cocina',
      'Fraguado, sellado y limpieza final',
    ],
    image: u('photo-1600607687939-ce8a6c25118c'),
  },
  {
    id: 'mantenimiento-general',
    title: 'Mantenimiento integral',
    icon: 'snow',
    summary: 'Un solo equipo para el mantenimiento de tu casa, oficina o local.',
    details: [
      'Planes de mantenimiento periódico',
      'Atención a empresas e instituciones',
      'Coordinación de varios oficios en una sola visita',
      'Informe del trabajo realizado',
    ],
    image: obra('serpentin'),
  },
];

export interface Slide {
  eyebrow: string;
  title: string;
  text: string;
  image: string;
  cta: { label: string; href: string };
}

export const SLIDES: Slide[] = [
  {
    eyebrow: 'Climatización',
    title: 'Aire fresco, instalado con precisión.',
    text: 'Instalación y mantenimiento de aire acondicionado para el calor de Lima.',
    image: obra('instalacion-split'),
    cta: { label: 'Ver servicios', href: '#servicios' },
  },
  {
    eyebrow: 'Muebles de melamine',
    title: 'Espacios a tu medida.',
    text: 'Cocinas, closets y mobiliario fabricados e instalados por nuestro equipo.',
    image: u('photo-1556911220-bff31c812dba', 1800),
    cta: { label: 'Cotizar un mueble', href: '#contacto' },
  },
  {
    eyebrow: 'Drywall y electricidad',
    title: 'Remodela sin complicaciones.',
    text: 'Tabiques, falsos techos e instalaciones eléctricas seguras en una sola coordinación.',
    image: obra('falso-techo'),
    cta: { label: 'Hablemos de tu proyecto', href: '#contacto' },
  },
  {
    eyebrow: 'Cerámicos y porcelanatos',
    title: 'Acabados que elevan cada ambiente.',
    text: 'Instalación de pisos y enchapes con nivelación exacta y juntas perfectas.',
    image: u('photo-1600607687939-ce8a6c25118c', 1800),
    cta: { label: 'Cotizar instalación', href: '#contacto' },
  },
  {
    eyebrow: 'Refrigeración y gasfitería',
    title: 'Soluciones que no se detienen.',
    text: 'Atención a hogares, comercios y empresas con mantenimiento preventivo y correctivo.',
    image: obra('condensadora-samsung'),
    cta: { label: 'Escríbenos', href: '#contacto' },
  },
];

export const GALLERY: { image: string; caption: string }[] = [
  { image: obra('tecnico-arnes'), caption: 'Instalación en altura con arnés' },
  { image: obra('nivelacion-soporte'), caption: 'Nivelación del soporte' },
  { image: obra('proyecto-comercial'), caption: 'Red de ductos en local comercial' },
  { image: obra('cortinas-aire'), caption: 'Cortinas de aire en tienda' },
  { image: obra('extractor'), caption: 'Instalación de rejilla y extractor' },
  { image: obra('ductos-estructura'), caption: 'Red de ductos sobre estructura de falso techo' },
  { image: obra('equipo-ventana'), caption: 'Equipo de ventana' },
  { image: obra('ductos-drywall'), caption: 'Caja de distribución de aire' },
  { image: obra('ducto-damper'), caption: 'Ducto con compuerta de regulación' },
  { image: obra('ductos-flexibles'), caption: 'Ductos flexibles aislados' },
];

export const STEPS = [
  { title: 'Nos escribes', text: 'Cuéntanos qué necesitas por WhatsApp o con el formulario.' },
  { title: 'Visita y evaluación', text: 'Revisamos el lugar y te explicamos las opciones.' },
  { title: 'Presupuesto claro', text: 'Recibes un presupuesto detallado antes de empezar.' },
  { title: 'Ejecución y entrega', text: 'Trabajamos limpio, a tiempo, y verificamos todo contigo.' },
];

export const FAQ = [
  {
    q: '¿En qué zonas atienden?',
    a: 'Atendemos toda Lima: Miraflores, San Isidro, Surquillo, San Borja, Surco, Barranco y distritos cercanos. Escríbenos para confirmar tu zona.',
  },
  {
    q: '¿Cada cuánto debo hacer mantenimiento a mi aire acondicionado?',
    a: 'En uso frecuente, lo recomendable es cada 3 a 6 meses. Así mantienes el rendimiento y reduces el consumo eléctrico.',
  },
  {
    q: '¿Cómo solicito un presupuesto?',
    a: 'Envíanos un mensaje por WhatsApp con el servicio, el distrito y, si puedes, fotos del lugar. Coordinamos la visita.',
  },
  {
    q: '¿Trabajan con empresas?',
    a: 'Sí. Atendemos hogares, negocios, oficinas e instituciones, incluidos planes de mantenimiento periódico.',
  },
];
