// Todo el copy de la landing vive aquí, separado de los componentes.
//
// Tono: le hablamos al dueño de un negocio, no a un programador. Frases cortas,
// sin tecnicismos ("deploy", "backend", "full-stack") y sin cifras, clientes
// ni reseñas inventadas. Solo proyectos reales en `projects`.
// El copy de la página de AgroNext vive en src/content-agronext.js.

export const site = {
  name: "techsolution",
  tagline: "Páginas web y software para negocios",
  // Número de WhatsApp en formato internacional, solo dígitos (ej. "5215512345678").
  // Mientras esté vacío, el botón flotante de WhatsApp no se muestra.
  whatsapp: "",
  whatsappMessage: "Hola, me interesa una página web para mi negocio.",
  // La acción principal: se escribe igual en el menú, el hero y el cierre.
  primaryAction: "Pide tu cotización",
};

// Rutas completas ("/#…") para que el menú funcione también desde /agronext.
export const nav = [
  { href: "/#ejemplos", label: "Ejemplos" },
  { href: "/#proyectos", label: "Proyectos" },
  { href: "/#paquetes", label: "Paquetes" },
  { href: "/agronext", label: "AgroNext" },
  { href: "/#preguntas", label: "Preguntas" },
];

export const hero = {
  kicker: "Para negocios chicos y medianos",
  headline: "Páginas web para los negocios de tu colonia",
  lead: "Hacemos la página de tu barbería, panadería, taller o restaurante: aparece en Google, se ve bien en el celular y tus clientes te escriben por WhatsApp.",
  fact: "Cotización sin costo · Respuesta en menos de 24 horas hábiles",
  secondaryLabel: "Ver ejemplos",
};

// Negocios ficticios de muestra: así se vería la página de cada giro.
// `icon` es una clave de components/Icon.jsx.
export const examples = [
  {
    kind: "Barbería",
    icon: "scissors",
    name: "Barbería El Bigote",
    domain: "barberiaelbigote.mx",
    color: "#1E3A5F",
    tint: "#E8EEF6",
    headline: "Cortes clásicos y modernos",
    text: "Agenda tu cita en un minuto y llega sin esperar.",
    items: [
      { title: "Corte de cabello", text: "Con máquina o tijera" },
      { title: "Arreglo de barba", text: "Toalla caliente incluida" },
      { title: "Corte y barba", text: "El paquete completo" },
    ],
    button: "Agendar cita",
    hours: "Lun a sáb · 10:00 a 20:00",
  },
  {
    kind: "Panadería",
    icon: "cake",
    name: "Panadería La Espiga",
    domain: "panaderialaespiga.mx",
    color: "#9D3C5E",
    tint: "#F7E9EE",
    headline: "Pan dulce recién horneado",
    text: "Encarga tu pastel o tu pedido para eventos por WhatsApp.",
    items: [
      { title: "Pan dulce", text: "Conchas, cuernitos y más" },
      { title: "Pasteles", text: "Por encargo" },
      { title: "Eventos", text: "Pedidos grandes" },
    ],
    button: "Hacer un pedido",
    hours: "Todos los días · 7:00 a 21:00",
  },
  {
    kind: "Taller",
    icon: "wrench",
    name: "Taller Hermanos Ruiz",
    domain: "tallerhermanosruiz.mx",
    color: "#8A4410",
    tint: "#F6ECE3",
    headline: "Tu auto en buenas manos",
    text: "Pide tu cotización antes de llevar el auto.",
    items: [
      { title: "Afinación", text: "Servicio completo" },
      { title: "Frenos", text: "Revisión y cambio" },
      { title: "Diagnóstico", text: "Con escáner" },
    ],
    button: "Pedir cotización",
    hours: "Lun a vie · 9:00 a 18:00",
  },
  {
    kind: "Gasolinera",
    icon: "fuel",
    name: "Servicio La Carretera",
    domain: "serviciolacarretera.mx",
    color: "#1F6B47",
    tint: "#E6F2EC",
    headline: "Abierto las 24 horas",
    text: "Consulta servicios, facturación y cómo llegar.",
    items: [
      { title: "Facturación", text: "En línea" },
      { title: "Tienda", text: "De conveniencia" },
      { title: "Servicios", text: "Aire y agua" },
    ],
    button: "Cómo llegar",
    hours: "Abierto las 24 horas",
  },
  {
    kind: "Restaurante",
    icon: "utensils",
    name: "Fonda Doña Lupe",
    domain: "fondadonalupe.mx",
    color: "#A3480C",
    tint: "#F8ECE2",
    headline: "Comida casera todos los días",
    text: "Consulta el menú del día y pide para llevar.",
    items: [
      { title: "Menú del día", text: "Sopa, guisado y agua" },
      { title: "Para llevar", text: "Pide por WhatsApp" },
      { title: "Eventos", text: "Comida para grupos" },
    ],
    button: "Ver el menú",
    hours: "Lun a sáb · 13:00 a 18:00",
  },
];

export const showcase = {
  kicker: "Ejemplos",
  headline: "Así se vería la página de tu negocio",
  lead: "Tu información, tus servicios y un botón para que te escriban. Elige un giro para ver el ejemplo en computadora y en celular.",
  note: "También hacemos páginas para florerías, consultorios, gimnasios, estéticas y tiendas.",
};

// Proyectos reales ya entregados. `screens` son capturas del sitio publicado
// (public/proyectos). No agregar proyectos sin algo publicado que mostrar.
export const projects = {
  kicker: "Proyectos",
  headline: "Lo que ya construimos",
  lead: "Además de páginas para negocios, hacemos plataformas a la medida: registros, sistemas para administrar tu operación y resultados en vivo.",
  items: [
    {
      name: "Quiniela Ciudadana Mundial 2026",
      client: "Marco Polo Aguirre",
      place: "Morelia, Michoacán",
      kind: "Plataforma web",
      summary:
        "Una dinámica gratuita del Mundial 2026 para los habitantes de Morelia. Cada participante se registraba en la fase del torneo que quería jugar, capturaba sus pronósticos y seguía su lugar en la tabla.",
      features: [
        "Registro por fase con folio y opción para recuperarlo",
        "Pronósticos de cada partido con foto del calendario impreso",
        "Tabla de posiciones por fase y acumulada",
        "Acceso con código QR desde el material impreso",
      ],
      url: "https://quiniela-drab.vercel.app",
      urlLabel: "Ver la plataforma",
      screens: [
        { src: "/proyectos/quiniela-inicio.jpg", alt: "Pantalla de inicio de la Quiniela Ciudadana Mundial 2026 con la ilustración de Marco Polo Aguirre" },
        { src: "/proyectos/quiniela-bases.jpg", alt: "Bases oficiales de la quiniela: participantes, registro por fases y puntos" },
      ],
    },
  ],
};

// Bloque del inicio que lleva a la página del producto.
export const productTeaser = {
  kicker: "Nuestro producto",
  name: "AgroNext",
  headline: "Software para administrar ranchos, cosechas y empaques",
  lead: "Un sistema que desarrollamos para el campo: parcelas, cosechas, nómina de cuadrillas, inocuidad, empaque y costos en un solo lugar.",
  points: [
    "Costo real por kilo en cada parcela",
    "Control de carencias y trazabilidad para exportar",
    "Nómina por jornal o por destajo",
  ],
  cta: "Conocer AgroNext",
  href: "/agronext",
  image: { src: "/agronext/dashboard.jpg", alt: "Tablero de AgroNext con superficie, cosecha, ventas y mermas" },
};

export const problems = {
  kicker: "Por qué una página",
  headline: "Tus clientes ya te buscan en el celular",
  lead: "Y si no te encuentran, encuentran a alguien más.",
  items: [
    {
      title: "Te buscan y no apareces",
      text: "Alguien busca “panadería cerca de mí” y encuentra a tu competencia, no a ti.",
    },
    {
      title: "Contestas lo mismo todo el día",
      text: "¿A qué hora abren? ¿Dónde están? ¿Cuánto cuesta? Tu página lo responde por ti.",
    },
    {
      title: "Tus redes no son tuyas",
      text: "Facebook e Instagram ayudan, pero una página propia da más confianza y aparece en Google.",
    },
  ],
};

export const benefits = {
  kicker: "Qué incluye",
  headline: "Todo lo que tu negocio necesita para recibir clientes",
  items: [
    { icon: "map-pin", title: "Apareces en Google y en Maps", text: "Te encuentran cuando buscan lo que vendes en tu zona." },
    { icon: "message", title: "Botón directo a WhatsApp", text: "Con un toque te escriben para pedir, agendar o preguntar." },
    { icon: "phone", title: "Hecha para el celular", text: "Casi todos tus clientes te van a ver desde su teléfono." },
    { icon: "list", title: "Tu menú, catálogo o precios", text: "Muestra lo que ofreces antes de que lleguen." },
    { icon: "clock", title: "Horario y ubicación a la vista", text: "Menos preguntas repetidas y nadie llega cuando ya cerraste." },
    { icon: "refresh", title: "Cambios cuando los necesites", text: "Precios, horarios o promociones: nos avisas y lo cambiamos." },
  ],
};

// Sin precios a propósito: se cotiza según el negocio.
export const plans = {
  kicker: "Paquetes",
  headline: "Empieza con lo que necesitas y crece después",
  lead: "Cada paquete se puede ampliar más adelante. No pagas hoy por lo que todavía no usas.",
  note: "Te damos una cotización sin costo y sin compromiso.",
  items: [
    {
      name: "Presencia",
      for: "Para empezar a aparecer en internet",
      features: [
        "Una página con tu información",
        "Botón de WhatsApp y llamada",
        "Horario, ubicación y mapa",
        "Alta en Google Maps",
      ],
    },
    {
      name: "Crecimiento",
      for: "Para mostrar todo lo que ofreces",
      badge: "Recomendado",
      features: [
        "Todo lo de Presencia",
        "Servicios, galería y quiénes somos",
        "Menú, catálogo o lista de precios",
        "Formulario de contacto",
        "Cambios de contenido cada mes",
      ],
    },
    {
      name: "Negocio en línea",
      for: "Para recibir pedidos o citas",
      features: [
        "Todo lo de Crecimiento",
        "Pedidos o citas en línea",
        "Promociones por temporada",
        "Reporte de visitas a tu página",
      ],
    },
  ],
};

export const process = {
  kicker: "Cómo trabajamos",
  headline: "Cuatro pasos, sin tecnicismos",
  steps: [
    { icon: "message", title: "Platicamos", text: "Nos cuentas de tu negocio y lo que quieres lograr." },
    { icon: "pen", title: "Diseñamos", text: "Te mostramos cómo se verá tu página y la ajustamos contigo." },
    { icon: "rocket", title: "Publicamos", text: "Tu página queda en línea, lista para que te encuentren." },
    { icon: "handshake", title: "Te acompañamos", text: "Hacemos los cambios que necesites y te ayudamos a crecer." },
  ],
};

export const faq = {
  kicker: "Preguntas",
  headline: "Lo que nos preguntan antes de empezar",
  items: [
    {
      q: "¿Cuánto cuesta una página web?",
      a: "Depende de lo que necesite tu negocio. Platicamos contigo y te damos una cotización clara, sin costo, antes de empezar.",
    },
    {
      q: "No sé nada de computadoras, ¿puedo tener mi página?",
      a: "Sí. Nosotros nos encargamos de todo; tú solo nos cuentas de tu negocio y nos mandas tus fotos.",
    },
    {
      q: "¿Cuánto tiempo tarda?",
      a: "Una página sencilla puede estar lista en pocos días. Las más completas toman un poco más; te damos una fecha desde el inicio.",
    },
    {
      q: "Ya tengo Facebook, ¿para qué quiero una página?",
      a: "Tu página es tuya: aparece en Google, da más confianza y reúne toda tu información en un solo lugar. Además, se conecta con tus redes.",
    },
    {
      q: "¿Solo hacen páginas web?",
      a: "No. También hacemos sistemas a la medida: registros, inventarios, citas o tableros para administrar tu negocio. Y tenemos AgroNext, nuestro sistema para el campo.",
    },
    {
      q: "¿Qué pasa si después quiero cambiar algo?",
      a: "Nos avisas y lo cambiamos: precios, horarios, fotos o promociones.",
    },
  ],
};

export const leadForm = {
  kicker: "Cotización",
  headline: "Cuéntanos de tu negocio",
  lead: "Déjanos tus datos y te contactamos en menos de 24 horas hábiles. La primera plática y la cotización no tienen costo.",
  points: [
    "Sin compromiso",
    "Te respondemos por WhatsApp o correo",
    "Tus datos no se comparten con nadie",
  ],
  fields: {
    name: "Tu nombre",
    phone: "WhatsApp o teléfono",
    email: "Correo electrónico",
    business: "¿Qué tipo de negocio tienes?",
    businessPlaceholder: "Barbería, panadería, taller…",
    message: "¿Qué te gustaría lograr con tu página?",
    messagePlaceholder: "Que me encuentren en Google y me pidan por WhatsApp",
    contactHint: "Déjanos al menos un teléfono o un correo.",
  },
  submitLabel: "Enviar mis datos",
  submittingLabel: "Enviando…",
  successMessage: "Recibimos tus datos. Te contactamos en menos de 24 horas hábiles.",
  errorMessage: "No se pudo enviar. Intenta de nuevo o escríbenos por WhatsApp.",
};

export const closing = {
  headline: "Tu negocio merece que lo encuentren",
  lead: "Una plática de 15 minutos basta para saber qué necesitas.",
};

export const footer = {
  copy: `© ${new Date().getFullYear()} techsolution`,
};
