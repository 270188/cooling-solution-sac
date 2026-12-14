// ─────────────────────────────────────────────────────────────
//  Páginas para empresas (SEO). Cada una se publica en
//  https://…/<slug>/ con su propio título, descripción y datos
//  estructurados. Edita aquí los textos.
// ─────────────────────────────────────────────────────────────

export interface Landing {
  slug: string;
  /** Texto corto para menús y enlaces. */
  label: string;
  /** <title> — lo que aparece en Google (máx. ~60 caracteres antes del nombre). */
  title: string;
  /** Meta descripción (máx. ~155 caracteres). */
  description: string;
  eyebrow: string;
  h1: string;
  intro: string;
  image: string;
  imageAlt: string;
  /** Nombre del servicio para Schema.org. */
  serviceType: string;
  pains: string[];
  includes: { t: string; d: string }[];
  faq: { q: string; a: string }[];
  related: string[];
}

const obra = (name: string) => `/images/obras/${name}.webp`;

/** Razones comunes a todas las páginas para empresas. */
export const WHY = [
  { t: 'Personal asegurado y documentado', d: 'Técnicos con SCTR y documentos de seguridad (IPERC, ATS, PETAR y checklist) para trabajar en centros comerciales, clínicas y edificios corporativos.' },
  { t: 'Ficha técnica por cada equipo', d: 'Registramos marca, modelo, capacidad y mediciones antes y después del servicio, con fotos. Usted sabe exactamente qué se hizo.' },
  { t: 'Sin interrumpir su operación', d: 'Coordinamos horarios temprano, de noche o en fin de semana, y hacemos limpieza en seco cuando el equipo está sobre oficinas o mercadería.' },
  { t: 'Empresa formal', d: 'Cooling Solution SAC, RUC 20616626524. Emitimos factura electrónica y cotización detallada antes de empezar.' },
];

export const LANDINGS: Landing[] = [
  {
    slug: 'mantenimiento-aire-acondicionado-empresas',
    label: 'Empresas',
    title: 'Mantenimiento de aire acondicionado para empresas en Lima',
    description: 'Mantenimiento preventivo y correctivo de aire acondicionado para empresas en Lima: oficinas, clínicas, tiendas y data rooms. Personal con SCTR y factura.',
    eyebrow: 'Servicio corporativo',
    h1: 'Mantenimiento de aire acondicionado para empresas en Lima',
    intro: 'Cuidamos los equipos de aire acondicionado de oficinas, clínicas, tiendas y cuartos de servidores, para que su operación no se detenga por el calor. Trabajamos con documentación de seguridad, ficha técnica por equipo y en horarios que no interrumpen a su personal ni a sus clientes.',
    image: obra('tecnico-arnes'),
    imageAlt: 'Técnico de Cooling Solution SAC trabajando en altura con arnés de seguridad',
    serviceType: 'Mantenimiento de aire acondicionado para empresas',
    pains: [
      'Los ambientes no enfrían aunque el equipo está prendido todo el día.',
      'El recibo de luz sube cada mes y nadie sabe por qué.',
      'El equipo gotea sobre escritorios, mercadería o pacientes.',
      'El centro comercial o el edificio exige documentos de seguridad que su proveedor no tiene.',
    ],
    includes: [
      { t: 'Mantenimiento preventivo programado', d: 'Limpieza profunda de evaporadora y condensadora, revisión eléctrica, drenaje y mediciones de presión, amperaje y temperatura.' },
      { t: 'Mantenimiento correctivo', d: 'Diagnóstico y solución de goteos, ruidos, fugas de gas, fallas eléctricas y equipos que no enfrían.' },
      { t: 'Equipos split, cassette, piso techo, ducto y fan coil', d: 'Atendemos equipos residenciales y comerciales, desde 9,000 hasta 60,000 BTU y sistemas por ductos.' },
      { t: 'Informe para su área de mantenimiento', d: 'Ficha técnica por equipo con mediciones, fotos y recomendaciones, lista para su archivo o auditoría.' },
    ],
    faq: [
      { q: '¿Cada cuánto debe hacerse el mantenimiento en una empresa?', a: 'En oficinas y comercios con uso diario, lo recomendable es cada 3 meses. En clínicas, cuartos de servidores y lugares con mucho polvo, puede ser mensual o bimestral.' },
      { q: '¿Trabajan con documentos de seguridad para centros comerciales?', a: 'Sí. Preparamos la relación de personal, la matriz IPERC, el ATS, el PETAR y el checklist que piden los portales de contratistas. Nuestro personal cuenta con SCTR.' },
      { q: '¿Pueden trabajar fuera del horario de oficina?', a: 'Sí. Coordinamos el servicio temprano, de noche o en fin de semana para no interrumpir a su equipo ni a sus clientes.' },
      { q: '¿Emiten factura?', a: 'Sí. Somos Cooling Solution SAC, RUC 20616626524, y emitimos factura electrónica por cada servicio.' },
    ],
    related: ['contrato-mantenimiento-aire-acondicionado', 'aire-acondicionado-oficinas', 'aire-acondicionado-clinicas', 'aire-acondicionado-tiendas-centros-comerciales'],
  },
  {
    slug: 'aire-acondicionado-clinicas',
    label: 'Clínicas y consultorios',
    title: 'Aire acondicionado para clínicas y consultorios en Lima',
    description: 'Mantenimiento de aire acondicionado para clínicas, consultorios y laboratorios en Lima. Limpieza, desinfección y trabajo sin interrumpir la atención.',
    eyebrow: 'Sector salud',
    h1: 'Aire acondicionado para clínicas, consultorios y laboratorios',
    intro: 'En un ambiente de salud, el aire acondicionado no es solo comodidad: protege a pacientes, medicinas, reactivos y equipos médicos. Mantenemos sus equipos limpios, desinfectados y funcionando, con un registro de cada servicio para su control interno.',
    image: obra('filtro-mantenimiento'),
    imageAlt: 'Limpieza de filtro de aire acondicionado durante un mantenimiento preventivo',
    serviceType: 'Mantenimiento de aire acondicionado para clínicas',
    pains: [
      'Salas de espera o consultorios calurosos que incomodan a los pacientes.',
      'Medicinas, vacunas o reactivos que necesitan temperatura estable.',
      'Malos olores o polvo que salen del equipo al prenderlo.',
      'Goteos en pasillos o consultorios que son un riesgo de caídas.',
    ],
    includes: [
      { t: 'Limpieza y desinfección', d: 'Filtros, serpentín, turbina y bandeja de drenaje con productos que eliminan hongos y bacterias, y pastillas antibacterianas en la bandeja.' },
      { t: 'Trabajo sin polvo ni agua en el ambiente', d: 'Cubrimos camillas y mobiliario, aspiramos mientras limpiamos y usamos limpiador en espuma sin enjuague cuando no se puede mojar.' },
      { t: 'Control de temperatura', d: 'Medimos la temperatura de salida del aire y la diferencia con el ambiente, y lo dejamos anotado en la ficha técnica.' },
      { t: 'Horarios fuera de consulta', d: 'Programamos el servicio antes de la apertura, después del cierre o en fin de semana.' },
    ],
    faq: [
      { q: '¿Cada cuánto se limpia el aire acondicionado de una clínica?', a: 'Recomendamos limpieza de filtros cada mes y mantenimiento completo cada 2 o 3 meses, según el uso y la cantidad de personas.' },
      { q: '¿El mantenimiento interrumpe la atención?', a: 'No tiene por qué. Trabajamos fuera del horario de consulta y en un consultorio a la vez, dejando el área limpia.' },
      { q: '¿Atienden laboratorios y farmacias?', a: 'Sí. También revisamos equipos de refrigeración donde se guardan medicinas o reactivos.' },
    ],
    related: ['contrato-mantenimiento-aire-acondicionado', 'mantenimiento-aire-acondicionado-empresas', 'reparacion-fugas-recarga-refrigerante'],
  },
  {
    slug: 'aire-acondicionado-oficinas',
    label: 'Oficinas corporativas',
    title: 'Aire acondicionado para oficinas en San Isidro y Miraflores',
    description: 'Aire acondicionado para oficinas y estudios en San Isidro, Miraflores y Surco: limpieza en seco en falso techo, revisión de ductos y factura.',
    eyebrow: 'Oficinas y estudios',
    h1: 'Aire acondicionado para oficinas en San Isidro, Miraflores y Surco',
    intro: 'Una oficina calurosa baja la productividad y da mala impresión a los clientes. Atendemos oficinas corporativas, estudios de abogados y consultoras con un servicio puntual, limpio y sin interrumpir las reuniones de su equipo.',
    image: obra('falso-techo'),
    imageAlt: 'Instalación de aire acondicionado en falso techo de oficina',
    serviceType: 'Mantenimiento de aire acondicionado para oficinas',
    pains: [
      'Salas de reuniones que no enfrían cuando están llenas.',
      'Equipos sobre el falso techo que no se pueden lavar con agua.',
      'Ruidos o goteos que molestan durante las reuniones.',
      'Equipos instalados hace años que nadie ha vuelto a revisar.',
    ],
    includes: [
      { t: 'Limpieza en seco de equipos en falso techo', d: 'Sopladora, aspiradora y limpiador en espuma sin enjuague para fan coil y equipos de ducto ubicados sobre oficinas.' },
      { t: 'Revisión de la circulación del aire', d: 'Verificamos rejillas, ductos y retornos. Si el equipo jala aire caliente, le proponemos cómo corregirlo.' },
      { t: 'Mantenimiento de condensadoras', d: 'Lavado con desincrustante, revisión eléctrica y de fugas de las unidades exteriores en azotea o patio.' },
      { t: 'Trabajo en horario coordinado', d: 'Temprano, de noche o en fin de semana, con protección de muebles y equipos.' },
    ],
    faq: [
      { q: '¿Se puede hacer el mantenimiento sin mojar la oficina?', a: 'Sí. Para equipos en falso techo hacemos limpieza en seco con sopladora, aspiradora y limpiador en espuma sin enjuague, que se va por el drenaje.' },
      { q: '¿Por qué la sala de reuniones no enfría aunque el equipo está limpio?', a: 'Muchas veces el equipo jala aire caliente de un espacio cerrado o el retorno es pequeño. Medimos temperaturas y le proponemos ductos o rejillas adicionales.' },
      { q: '¿Atienden edificios en San Isidro y Miraflores?', a: 'Sí. Estamos en Miraflores y atendemos San Isidro, Surco, San Borja, Barranco y toda Lima.' },
    ],
    related: ['mantenimiento-fan-coil-ductos', 'contrato-mantenimiento-aire-acondicionado', 'mantenimiento-aire-acondicionado-empresas'],
  },
  {
    slug: 'aire-acondicionado-tiendas-centros-comerciales',
    label: 'Tiendas en centros comerciales',
    title: 'Aire acondicionado para tiendas en centros comerciales',
    description: 'Mantenimiento de aire acondicionado para tiendas en centros comerciales de Lima, con SCTR, IPERC, ATS y PETAR para el portal de contratistas.',
    eyebrow: 'Retail y centros comerciales',
    h1: 'Aire acondicionado para tiendas en centros comerciales',
    intro: 'Los centros comerciales exigen que cada contratista tenga su personal asegurado y sus documentos de seguridad aprobados. Nos encargamos de todo eso y hacemos el mantenimiento fuera del horario de atención, para que su tienda abra fresca y sin goteos.',
    image: obra('cortinas-aire'),
    imageAlt: 'Cortinas de aire instaladas en la entrada de una tienda comercial',
    serviceType: 'Mantenimiento de aire acondicionado para tiendas',
    pains: [
      'El mall pide documentos de seguridad que su proveedor no sabe preparar.',
      'El equipo gotea sobre la mercadería o el piso de venta.',
      'Los clientes salen de la tienda porque hace calor.',
      'Solo se puede trabajar de noche o antes de la apertura.',
    ],
    includes: [
      { t: 'Documentos para el portal de contratistas', d: 'Relación de personal, SCTR, matriz IPERC, cronograma, ATS, PETAR y checklist de herramientas.' },
      { t: 'Mantenimiento preventivo profundo', d: 'Evaporadora y condensadora, drenaje, revisión eléctrica y mediciones, con informe y fotos.' },
      { t: 'Corrección de goteos', d: 'Limpieza y desinfección del drenaje, revisión de la pendiente y, si hace falta, instalación de bomba de condensado.' },
      { t: 'Trabajo nocturno o antes de la apertura', d: 'Coordinamos con la administración del centro comercial y entregamos el área limpia.' },
    ],
    faq: [
      { q: '¿Qué documentos piden los centros comerciales a los contratistas?', a: 'Normalmente piden SCTR de salud y pensión, relación de personal, matriz IPERC, cronograma de actividades, ATS, PETAR para trabajos de riesgo y checklist de equipos. Nosotros los preparamos.' },
      { q: '¿Atienden tiendas de cadena con varios locales?', a: 'Sí. Podemos programar el mantenimiento de todos sus locales en Lima con un solo contrato.' },
      { q: '¿Qué hacen si el aire gotea?', a: 'Limpiamos y desinfectamos la bandeja y el drenaje, revisamos la pendiente y, si el agua no sale por gravedad, instalamos una bomba de condensado.' },
    ],
    related: ['contrato-mantenimiento-aire-acondicionado', 'mantenimiento-aire-acondicionado-empresas', 'reparacion-fugas-recarga-refrigerante'],
  },
  {
    slug: 'climatizacion-cuarto-de-servidores',
    label: 'Cuartos de servidores',
    title: 'Aire acondicionado para cuartos de servidores en Lima',
    description: 'Mantenimiento y atención de aire acondicionado para cuartos de servidores, racks y data rooms en Lima. Temperatura estable para proteger sus equipos.',
    eyebrow: 'Tecnología',
    h1: 'Aire acondicionado para cuartos de servidores y data rooms',
    intro: 'Si el aire acondicionado del cuarto de servidores falla, los equipos se calientan, se apagan o se dañan. Mantenemos sus equipos funcionando las 24 horas, con revisiones periódicas que detectan fallas antes de que ocurran.',
    image: obra('condensadora-samsung'),
    imageAlt: 'Unidad condensadora de aire acondicionado revisada por Cooling Solution SAC',
    serviceType: 'Climatización de cuartos de servidores',
    pains: [
      'El cuarto de servidores se calienta en las tardes de verano.',
      'Un solo equipo enfría todo y no hay respaldo si falla.',
      'Alarmas de temperatura en los servidores o en el UPS.',
      'Nadie revisa el equipo hasta que deja de funcionar.',
    ],
    includes: [
      { t: 'Mantenimiento preventivo mensual o bimestral', d: 'Limpieza, revisión eléctrica y medición de presiones y temperaturas para detectar fallas a tiempo.' },
      { t: 'Revisión de la carga de calor', d: 'Verificamos si la capacidad del equipo alcanza para la cantidad de racks y le recomendamos un equipo de respaldo si hace falta.' },
      { t: 'Instalación de equipo de respaldo', d: 'Instalamos un segundo equipo para que el cuarto siga frío durante un mantenimiento o una falla.' },
      { t: 'Atención de emergencias', d: 'Atención prioritaria por WhatsApp para equipos de cuartos de servidores.' },
    ],
    faq: [
      { q: '¿A qué temperatura debe estar un cuarto de servidores?', a: 'Lo usual es mantener el aire que entra a los equipos entre 18 y 27 °C, sin cambios bruscos. Revisamos que su equipo lo logre durante todo el día.' },
      { q: '¿Necesito dos equipos de aire acondicionado?', a: 'Si el cuarto no puede apagarse, lo recomendable es tener un equipo de respaldo, para no depender de uno solo.' },
      { q: '¿Cada cuánto se hace el mantenimiento?', a: 'Como estos equipos trabajan las 24 horas, recomendamos mantenimiento mensual o cada dos meses.' },
    ],
    related: ['contrato-mantenimiento-aire-acondicionado', 'reparacion-fugas-recarga-refrigerante', 'mantenimiento-aire-acondicionado-empresas'],
  },
  {
    slug: 'mantenimiento-fan-coil-ductos',
    label: 'Fan coil y ductos',
    title: 'Mantenimiento de fan coil y equipos de ducto en Lima',
    description: 'Mantenimiento de fan coil, equipos de ducto y piso techo en Lima. Limpieza en seco en falso techo, revisión de ductos, rejillas y retornos de aire.',
    eyebrow: 'Sistemas por ductos',
    h1: 'Mantenimiento de fan coil, equipos de ducto y piso techo',
    intro: 'Los equipos de ducto y fan coil están escondidos en el falso techo y casi nadie los revisa hasta que dejan de enfriar. Los limpiamos sin mojar sus ambientes y revisamos toda la red de ductos y rejillas para que el aire llegue frío a cada sala.',
    image: obra('ductos-estructura'),
    imageAlt: 'Red de ductos de aire acondicionado sobre estructura de falso techo',
    serviceType: 'Mantenimiento de fan coil y ductos',
    pains: [
      'Las rejillas botan aire, pero no sale frío.',
      'El equipo está sobre el falso techo y no se puede lavar con agua.',
      'Algunas salas enfrían y otras no.',
      'Polvo o mal olor que sale por las rejillas.',
    ],
    includes: [
      { t: 'Limpieza en seco del fan coil', d: 'Filtros, serpentín, turbina y bandeja con sopladora, aspiradora y limpiador en espuma sin enjuague.' },
      { t: 'Revisión de ductos y rejillas', d: 'Revisamos uniones, aislamiento, rejillas de inyección y de retorno, y la circulación del aire.' },
      { t: 'Mejora del retorno de aire', d: 'Si el equipo jala aire caliente de un espacio cerrado, instalamos ductos y rejillas de retorno.' },
      { t: 'Checklist de procedimiento completo', d: 'Seguimos un protocolo por fases, con mediciones antes y después y criterios de aceptación.' },
    ],
    faq: [
      { q: '¿Qué es un fan coil?', a: 'Es la unidad interior de un sistema de aire acondicionado por ductos: enfría el aire y lo envía a las salas a través de ductos y rejillas.' },
      { q: '¿Por qué mi equipo de ducto no enfría?', a: 'Las causas más comunes son serpentín sucio, falta de gas, ductos con fugas o un retorno de aire mal diseñado. Lo medimos y le explicamos qué pasa.' },
      { q: '¿Cuánto demora el mantenimiento de un fan coil?', a: 'Entre 3 y 4 horas por equipo, según la capacidad y el acceso en el falso techo.' },
    ],
    related: ['aire-acondicionado-oficinas', 'contrato-mantenimiento-aire-acondicionado', 'reparacion-fugas-recarga-refrigerante'],
  },
  {
    slug: 'contrato-mantenimiento-aire-acondicionado',
    label: 'Contratos de mantenimiento',
    title: 'Contrato de mantenimiento de aire acondicionado en Lima',
    description: 'Planes y contratos de mantenimiento de aire acondicionado para empresas en Lima: visitas programadas, prioridad en emergencias e informe técnico por equipo.',
    eyebrow: 'Planes para empresas',
    h1: 'Contratos de mantenimiento de aire acondicionado para empresas',
    intro: 'Con un contrato de mantenimiento, usted se olvida de llamar cada vez que algo falla: nosotros programamos las visitas, llevamos el historial de cada equipo y le damos prioridad cuando surge una emergencia.',
    image: obra('equipo-azotea'),
    imageAlt: 'Mantenimiento de equipo de aire acondicionado en azotea',
    serviceType: 'Contrato de mantenimiento de aire acondicionado',
    pains: [
      'Cada verano hay que buscar un técnico de urgencia.',
      'No hay registro de cuándo se hizo el último mantenimiento.',
      'Las fallas aparecen justo en los días de más calor.',
      'Cada servicio tiene un precio distinto y hay que aprobarlo de nuevo.',
    ],
    includes: [
      { t: 'Plan Básico', d: 'Mantenimiento preventivo cada 6 meses, ficha técnica por equipo y precio fijo por visita.' },
      { t: 'Plan Plus', d: 'Mantenimiento cada 3 meses, informe con fotos y mediciones, y prioridad en atenciones correctivas.' },
      { t: 'Plan Premium', d: 'Mantenimiento mensual o bimestral, atención de emergencias prioritaria y revisión de la carga de calor de sus ambientes.' },
      { t: 'Historial de sus equipos', d: 'Guardamos la ficha de cada equipo para ver su evolución y anticipar cambios de piezas.' },
    ],
    faq: [
      { q: '¿Cuánto cuesta un contrato de mantenimiento?', a: 'Depende del número de equipos, su capacidad y la frecuencia. Le enviamos una propuesta con precio fijo por visita después de conocer sus equipos.' },
      { q: '¿Qué pasa si un equipo falla entre visitas?', a: 'Los clientes con contrato tienen prioridad en la atención. Las reparaciones y repuestos se cotizan aparte antes de ejecutarlas.' },
      { q: '¿El contrato tiene permanencia mínima?', a: 'Lo acordamos con cada empresa. Lo más común es un contrato anual con visitas programadas.' },
    ],
    related: ['mantenimiento-aire-acondicionado-empresas', 'aire-acondicionado-clinicas', 'climatizacion-cuarto-de-servidores'],
  },
  {
    slug: 'reparacion-fugas-recarga-refrigerante',
    label: 'Fugas y recarga de gas',
    title: 'Detección de fugas y recarga de gas refrigerante en Lima',
    description: 'Detección y reparación de fugas con nitrógeno, soldadura de plata, vacío y recarga de gas R410A, R32 y R22 para aire acondicionado en Lima.',
    eyebrow: 'Reparación',
    h1: 'Detección de fugas y recarga de gas refrigerante',
    intro: 'Si su aire acondicionado ya no enfría como antes, es posible que tenga una fuga de gas. Recargar sin reparar es perder dinero: encontramos la fuga, la reparamos y recién entonces recargamos el gas a la presión correcta.',
    image: obra('serpentin'),
    imageAlt: 'Serpentín de aire acondicionado revisado durante la detección de fugas',
    serviceType: 'Reparación de fugas y recarga de refrigerante',
    pains: [
      'El equipo enfría cada vez menos.',
      'Se forma hielo en las tuberías o en el serpentín.',
      'Ya le recargaron gas y al poco tiempo volvió a fallar.',
      'El compresor trabaja todo el tiempo y el recibo de luz sube.',
    ],
    includes: [
      { t: 'Detección con nitrógeno y detector', d: 'Presurizamos el sistema con nitrógeno y ubicamos la fuga con detector electrónico y espuma.' },
      { t: 'Reparación con soldadura de plata', d: 'Reparamos el punto de fuga y hacemos prueba de hermeticidad antes de cargar gas.' },
      { t: 'Vacío del sistema', d: 'Retiramos humedad y aire con bomba de vacío para proteger el compresor.' },
      { t: 'Recarga de R410A, R32 o R22', d: 'Cargamos el refrigerante correcto hasta las presiones de trabajo y verificamos el funcionamiento.' },
    ],
    faq: [
      { q: '¿Por qué no basta con recargar el gas?', a: 'El gas no se gasta: si falta, es porque hay una fuga. Si no se repara, el gas se vuelve a escapar y el compresor se daña.' },
      { q: '¿Trabajan con gas R22?', a: 'Sí. Reparamos y recargamos equipos con R22, R410A y R32.' },
      { q: '¿Tiene garantía la reparación de fuga?', a: 'Sí. Damos garantía sobre los puntos de fuga reparados. El plazo se indica en la cotización.' },
    ],
    related: ['mantenimiento-aire-acondicionado-empresas', 'mantenimiento-fan-coil-ductos', 'contrato-mantenimiento-aire-acondicionado'],
  },
];

export const landingBySlug = (slug: string) => LANDINGS.find((l) => l.slug === slug)!;
