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
  whatsappMessage: "Hola, me interesa una página web o un sistema para mi negocio.",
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
  kicker: "Para negocios que quieren crecer",
  headline: "Empieza con tu página. Crece con tu propio sistema.",
  lead: "Primero, que tus clientes te encuentren en Google y te escriban por WhatsApp. Después, cuando lo necesites, un sistema para tus pedidos, citas o inventario, hecho a la medida de cómo trabajas.",
  fact: "Cotización sin costo · Respuesta en menos de 24 horas hábiles",
  secondaryLabel: "Ver lo que hacemos",
  // La imagen cuenta la misma historia con un solo negocio (ficticio): la
  // página de la panadería en el celular y, en la computadora, el sistema con
  // el que la panadería lleva sus pedidos.
  imageLabel:
    "Ejemplo: la página de Panadería La Espiga en un celular y, en la computadora, el sistema donde la panadería lleva sus pedidos del día.",
  notice: { title: "Nuevo pedido desde tu página", text: "Pastel de chocolate · para el sábado" },
  app: {
    domain: "sistema.panaderialaespiga.mx",
    app: "La Espiga",
    color: "#9D3C5E",
    screen: "Pedidos de hoy",
    action: "Nuevo pedido",
    nav: ["Inicio", "Pedidos", "Inventario", "Clientes", "Reportes"],
    kpis: [["Pedidos hoy", "24"], ["Por entregar", "7"], ["Por agotarse", "3"]],
    cols: ["Cliente", "Pedido", "Entrega", "Estado"],
    rows: [
      // Textos cortos: en el hero la tabla es angosta.
      ["Ana Torres", "Tres leches", "11:00", "Listo", "ok"],
      ["Café Centro", "Conchas", "12:30", "En el horno", "wait"],
      ["Salón Arcos", "Pastel", "17:00", "En el horno", "wait"],
      ["Luis Ramírez", "Rosca", "18:00", "Listo", "ok"],
      ["Hotel Plaza", "Bolillos", "19:30", "Falta harina", "no"],
    ],
  },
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
  headline: "Así se vería lo que hacemos para ti",
  modes: [
    {
      id: "paginas",
      label: "Páginas para negocios",
      lead: "Tu información, tus servicios y un botón para que te escriban. Elige un giro para ver el ejemplo en computadora y en celular.",
      note: "También hacemos páginas para florerías, consultorios, gimnasios, estéticas y tiendas.",
    },
    {
      id: "software",
      label: "Software a la medida",
      lead: "Sistemas hechos para la forma en que ya trabajas: inventarios, citas, ventas, reportes. Elige uno para ver cómo se vería.",
      note: "Los datos de las pantallas son de ejemplo. Si tu operación vive en hojas de Excel, WhatsApp y libretas, platícanos cómo trabajas.",
    },
  ],
};

// Ejemplos de software a la medida (datos inventados para la maqueta).
// status: "ok" verde, "wait" ámbar, "no" rojo.
export const customSoftware = [
  {
    label: "Inventario y pedidos",
    title: "Inventario y pedidos para tu distribuidora",
    text: "Sabes qué tienes en cada almacén, qué se vendió y qué hay que pedir, sin hojas de Excel sueltas.",
    points: ["Existencias por sucursal en tiempo real", "Pedidos de clientes con su estado", "Aviso cuando un producto está por agotarse"],
    domain: "sistema.distribuidoraelpuente.mx",
    app: "El Puente",
    color: "#1D4ED8",
    screen: "Pedidos de hoy",
    action: "Nuevo pedido",
    nav: ["Inicio", "Pedidos", "Inventario", "Clientes", "Reportes"],
    kpis: [["Pedidos hoy", "38"], ["Por entregar", "12"], ["Por agotarse", "5"]],
    cols: ["Cliente", "Producto", "Cantidad", "Estado"],
    rows: [
      ["Abarrotes Lupita", "Aceite 1 L", "24 cajas", "Entregado", "ok"],
      ["Tienda San Juan", "Arroz 1 kg", "10 bultos", "En ruta", "wait"],
      ["Minisúper Centro", "Frijol 1 kg", "8 bultos", "En ruta", "wait"],
      ["Cremería La Vaca", "Azúcar 2 kg", "15 bultos", "Sin existencia", "no"],
      ["Tienda El Sol", "Harina 1 kg", "6 bultos", "Entregado", "ok"],
    ],
  },
  {
    label: "Agenda y citas",
    title: "Agenda en línea para consultorios y estéticas",
    text: "Tus clientes reservan solos, reciben recordatorio y tú ves el día completo de cada persona del equipo.",
    points: ["Reservas desde la página o WhatsApp", "Recordatorios automáticos", "Agenda por especialista o silla"],
    domain: "citas.consultoriosantamaria.mx",
    app: "Santa María",
    color: "#0F766E",
    screen: "Citas del martes",
    action: "Agendar cita",
    nav: ["Inicio", "Agenda", "Pacientes", "Servicios", "Reportes"],
    kpis: [["Citas hoy", "21"], ["Confirmadas", "17"], ["Huecos libres", "4"]],
    cols: ["Paciente", "Servicio", "Hora", "Estado"],
    rows: [
      ["Ana Torres", "Consulta general", "9:00", "Confirmada", "ok"],
      ["Luis Méndez", "Limpieza dental", "10:30", "Confirmada", "ok"],
      ["Rosa Pérez", "Revisión", "11:15", "Por confirmar", "wait"],
      ["Jorge Díaz", "Consulta general", "12:00", "Canceló", "no"],
      ["Sofía Ruiz", "Ortodoncia", "13:30", "Confirmada", "ok"],
    ],
  },
  {
    label: "Panel de ventas",
    title: "Panel de ventas para varias sucursales",
    text: "Las ventas de todas tus sucursales en una sola pantalla, para decidir con números y no con corazonadas.",
    points: ["Ventas por sucursal y por día", "Productos más vendidos", "Reporte que llega solo cada lunes"],
    domain: "panel.cafeteriaslaesquina.mx",
    app: "La Esquina",
    color: "#9A3412",
    screen: "Ventas de la semana",
    action: "Descargar reporte",
    nav: ["Inicio", "Ventas", "Sucursales", "Productos", "Equipo"],
    kpis: [["Ventas semana", "$84,200"], ["Ticket promedio", "$96"], ["Sucursal líder", "Centro"]],
    cols: ["Sucursal", "Encargado", "Ventas", "Meta"],
    rows: [
      ["Centro", "Mariana G.", "$31,400", "Superada", "ok"],
      ["Altozano", "Pedro L.", "$22,900", "Superada", "ok"],
      ["Tres Marías", "Elena V.", "$17,300", "Cerca", "wait"],
      ["Camelinas", "Raúl S.", "$12,600", "Abajo", "no"],
      ["Total", "—", "$84,200", "Cerca", "wait"],
    ],
  },
];


// Proyectos reales ya entregados. `screens` son capturas del sitio publicado
// (public/proyectos). No agregar proyectos sin algo publicado que mostrar.
export const projects = {
  kicker: "Proyectos",
  headline: "Lo que ya construimos",
  lead: "Páginas para personas y negocios, plataformas a la medida y nuestro propio software. Elige un proyecto para verlo en grande.",
  // Para agregar un proyecto, copia un bloque. media.desktop es una captura de
  // computadora (1200 × 750) y media.phones, capturas de celular (390 × 844).
  items: [
    {
      name: "Marco Polo Aguirre",
      kind: "Páginas web",
      place: "Morelia, Michoacán",
      summary:
        "Sitio personal de un diputado local que reúne su biografía, su trayectoria por periodo, las acciones en las que participó y una galería de recorridos.",
      features: [
        "Trayectoria ordenada por periodo legislativo",
        "Acciones con la fuente enlazada",
        "Galería de recorridos con fotos ampliables",
        "Enlaces a sus redes sociales",
      ],
      url: "https://marcopoloaguirre.vercel.app",
      urlLabel: "Ver el sitio",
      external: true,
      media: {
        desktop: { src: "/proyectos/marco-polo-escritorio.jpg", alt: "Inicio del sitio de Marco Polo Aguirre en computadora, con su nombre en grande y su fotografía", width: 1200, height: 750 },
        phones: [{ src: "/proyectos/marco-polo-celular.jpg", alt: "El mismo sitio en un celular" }],
      },
    },
    {
      name: "Quiniela Ciudadana Mundial 2026",
      kind: "Software a la medida",
      place: "Morelia, Michoacán",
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
      external: true,
      media: {
        phones: [
          { src: "/proyectos/quiniela-inicio.jpg", alt: "Pantalla de inicio de la Quiniela Ciudadana Mundial 2026 con la ilustración de Marco Polo Aguirre" },
          { src: "/proyectos/quiniela-bases.jpg", alt: "Bases oficiales de la quiniela: participantes, registro por fases y puntos" },
        ],
      },
    },
    {
      name: "AgroNext",
      kind: "Producto propio",
      place: "Para ranchos y empaques",
      summary:
        "Nuestro sistema para el campo: parcelas, cosechas, nómina de cuadrillas, inocuidad, empaque y costos en un solo lugar.",
      features: [
        "Costo real por kilo en cada parcela",
        "Control de carencias y trazabilidad para exportar",
        "Nómina por jornal o por destajo",
        "Tablero con superficie, cosecha, ventas y mermas",
      ],
      url: "/agronext",
      urlLabel: "Conocer AgroNext",
      external: false,
      media: {
        desktop: { src: "/agronext/dashboard.jpg", alt: "Tablero de AgroNext con superficie, cosecha, ventas y mermas", width: 1024, height: 640 },
      },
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
