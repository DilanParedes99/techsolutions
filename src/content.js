// Todo el copy de la landing vive aquí, separado de los componentes.
// Cambiar texto no debería requerir tocar JSX ni lógica.
//
// Regla de tono: le hablamos al dueño de un negocio, no a un programador.
// Nada de "stack", "deploy", "backend" ni "full-stack". Si una frase
// necesitaría explicarse, se cambia por lo que el cliente gana con ella.

export const site = {
  name: "techsolution",
  tagline: "Páginas web para negocios que quieren crecer",
  // Número de WhatsApp en formato internacional, solo dígitos (ej. "5215512345678").
  // Mientras esté vacío, el botón flotante de WhatsApp no se muestra.
  whatsapp: "",
  whatsappMessage: "Hola, me interesa una página web para mi negocio.",
};

export const nav = [
  { href: "#beneficios", label: "Qué incluye" },
  { href: "#paquetes", label: "Paquetes" },
  { href: "#preguntas", label: "Preguntas" },
];

export const hero = {
  eyebrow: "Para negocios chicos y medianos",
  headline: "Que más clientes encuentren tu negocio.",
  subhead:
    "Creamos la página web de tu barbería, pastelería, taller o tienda: que aparezca en Google, se vea bien en el celular y que tus clientes te escriban por WhatsApp con un solo toque.",
  ctaLabel: "Quiero mi página",
  secondaryCtaLabel: "Ver paquetes",
  highlights: [
    "Sin conocimientos técnicos",
    "Lista en días, no en meses",
    "Te acompañamos después",
  ],
  // Ejemplos que rotan en el celular del hero. Son negocios ficticios de muestra.
  showcase: [
    {
      kind: "Barbería",
      name: "Barbería El Bigote",
      emoji: "💈",
      color: "#1E3A5F",
      tagline: "Cortes clásicos y modernos",
      items: ["Corte de cabello", "Arreglo de barba", "Corte + barba"],
      button: "Agendar cita",
    },
    {
      kind: "Pastelería",
      name: "Pastelería Dulce Hogar",
      emoji: "🎂",
      color: "#B4436C",
      tagline: "Pasteles para cada celebración",
      items: ["Pasteles de cumpleaños", "Cupcakes", "Pedidos especiales"],
      button: "Hacer un pedido",
    },
    {
      kind: "Gasolinera",
      name: "Servicio La Carretera",
      emoji: "⛽",
      color: "#1F7A4D",
      tagline: "Abierto las 24 horas",
      items: ["Precios del día", "Tienda de conveniencia", "Facturación"],
      button: "Ver promociones",
    },
    {
      kind: "Taller",
      name: "Taller Mecánico Hermanos Ruiz",
      emoji: "🔧",
      color: "#9A4A12",
      tagline: "Tu auto en buenas manos",
      items: ["Afinación", "Frenos", "Diagnóstico"],
      button: "Pedir cotización",
    },
  ],
};

export const problems = {
  eyebrow: "¿Te suena familiar?",
  headline: "Hoy tus clientes te buscan en internet. ¿Te están encontrando?",
  items: [
    {
      icon: "🔍",
      title: "Te buscan y no apareces",
      text: "Alguien busca “pastelería cerca de mí” y encuentra a tu competencia, no a ti.",
    },
    {
      icon: "💬",
      title: "Siempre las mismas preguntas",
      text: "¿A qué hora abren? ¿Dónde están? ¿Cuánto cuesta? Respondes lo mismo todo el día.",
    },
    {
      icon: "📱",
      title: "Solo dependes de redes sociales",
      text: "Tu Facebook o Instagram ayudan, pero no son tuyos y no te dan la misma confianza.",
    },
  ],
};

export const audience = {
  eyebrow: "Para quién es",
  headline: "Hecho para negocios como el tuyo",
  subhead:
    "No importa si tienes un local o diez. Si tienes clientes, una página web te ayuda a conseguir más.",
  businesses: [
    { emoji: "💈", name: "Barberías y estéticas" },
    { emoji: "🎂", name: "Pastelerías y panaderías" },
    { emoji: "⛽", name: "Gasolineras" },
    { emoji: "🌮", name: "Restaurantes y fondas" },
    { emoji: "🔧", name: "Talleres mecánicos" },
    { emoji: "🦷", name: "Consultorios" },
    { emoji: "🛍️", name: "Tiendas y boutiques" },
    { emoji: "🏋️", name: "Gimnasios" },
  ],
};

export const benefits = {
  eyebrow: "Qué incluye",
  headline: "Todo lo que tu negocio necesita para vender más",
  items: [
    {
      icon: "📍",
      title: "Apareces en Google y Maps",
      text: "Tus clientes te encuentran cuando buscan lo que vendes en tu zona.",
    },
    {
      icon: "💬",
      title: "Botón directo a WhatsApp",
      text: "Con un toque, te escriben para pedir, agendar o preguntar.",
    },
    {
      icon: "📱",
      title: "Se ve perfecto en el celular",
      text: "Casi todos tus clientes te van a ver desde su teléfono. Lo cuidamos.",
    },
    {
      icon: "📋",
      title: "Tu menú, catálogo o precios",
      text: "Muestra lo que ofreces con fotos, para que te elijan antes de llegar.",
    },
    {
      icon: "🕒",
      title: "Horario y ubicación siempre a la vista",
      text: "Menos preguntas repetidas y menos clientes que llegan cuando ya cerraste.",
    },
    {
      icon: "⭐",
      title: "Una imagen profesional",
      text: "Una página propia transmite confianza y te distingue de la competencia.",
    },
  ],
};

// Sin precios aquí a propósito: se cotiza según el negocio.
// Los paquetes muestran el camino para crecer poco a poco.
export const plans = {
  eyebrow: "Paquetes",
  headline: "Empieza con lo que necesitas hoy y crece cuando estés listo",
  subhead:
    "Cada paquete se puede ampliar después. No tienes que pagar hoy por lo que todavía no usas.",
  note: "Te damos una cotización sin costo y sin compromiso según tu negocio.",
  ctaLabel: "Pedir cotización",
  items: [
    {
      name: "Presencia",
      for: "Para empezar a aparecer en internet",
      features: [
        "Página de una sección con tu información",
        "Botón de WhatsApp y llamada",
        "Horario, ubicación y mapa",
        "Alta en Google Maps",
      ],
    },
    {
      name: "Crecimiento",
      for: "Para mostrar todo lo que ofreces",
      highlight: true,
      badge: "Recomendado",
      features: [
        "Todo lo de Presencia",
        "Varias secciones: servicios, galería, nosotros",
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
        "Pedidos o reservaciones en línea",
        "Promociones y temporadas",
        "Reporte de cuántas personas te visitan",
        "Acompañamiento para seguir creciendo",
      ],
    },
  ],
};

export const process = {
  eyebrow: "Cómo trabajamos",
  headline: "Fácil, de principio a fin",
  steps: [
    {
      step: "1",
      title: "Platicamos",
      description: "Nos cuentas de tu negocio y lo que quieres lograr. Sin tecnicismos.",
    },
    {
      step: "2",
      title: "Diseñamos",
      description: "Te mostramos cómo se verá tu página y la ajustamos hasta que te encante.",
    },
    {
      step: "3",
      title: "Publicamos",
      description: "Tu página queda en línea y lista para que tus clientes te encuentren.",
    },
    {
      step: "4",
      title: "Te acompañamos",
      description: "Hacemos cambios cuando los necesites y te ayudamos a crecer.",
    },
  ],
};

export const faq = {
  eyebrow: "Preguntas frecuentes",
  headline: "Lo que nos suelen preguntar",
  items: [
    {
      q: "¿Cuánto cuesta una página web?",
      a: "Depende de lo que necesite tu negocio. Platicamos contigo y te damos una cotización clara, sin costo y sin compromiso, antes de empezar.",
    },
    {
      q: "No sé nada de computadoras, ¿puedo tener mi página?",
      a: "Claro. Nosotros nos encargamos de todo. Tú solo nos cuentas de tu negocio y nos mandas tus fotos.",
    },
    {
      q: "¿Cuánto tiempo tarda?",
      a: "Una página sencilla puede estar lista en pocos días. Las más completas toman un poco más; te damos una fecha desde el inicio.",
    },
    {
      q: "Ya tengo Facebook o Instagram, ¿para qué quiero una página?",
      a: "Las redes ayudan, pero tu página es tuya: aparece en Google, da más confianza y reúne toda tu información en un solo lugar. Además, se conectan entre sí.",
    },
    {
      q: "¿Qué pasa si después quiero cambiar algo?",
      a: "Nos avisas y lo cambiamos. Precios, horarios, fotos o promociones: tu página crece contigo.",
    },
  ],
};

export const leadForm = {
  eyebrow: "Contacto",
  headline: "Platiquemos de tu negocio",
  subhead:
    "Déjanos tus datos y te contactamos en menos de 24 horas hábiles. La primera plática y la cotización no tienen costo.",
  reassurance: [
    "Sin compromiso",
    "Te respondemos por WhatsApp o correo",
    "Tus datos no se comparten con nadie",
  ],
  fields: {
    name: "Tu nombre",
    phone: "WhatsApp o teléfono",
    email: "Correo electrónico",
    business: "¿Qué tipo de negocio tienes?",
    businessPlaceholder: "Ej. barbería, pastelería, taller…",
    message: "¿Qué te gustaría lograr con tu página?",
    messagePlaceholder: "Ej. que me encuentren en Google y me pidan por WhatsApp",
    contactHint: "Déjanos al menos un teléfono o un correo.",
  },
  submitLabel: "Quiero que me contacten",
  submittingLabel: "Enviando…",
  successMessage: "¡Listo! Recibimos tus datos. Te contactamos en menos de 24 horas hábiles.",
  errorMessage: "Algo falló al enviar. Intenta de nuevo o escríbenos por WhatsApp.",
};

export const footer = {
  copy: `© ${new Date().getFullYear()} techsolution. Todos los derechos reservados.`,
};
