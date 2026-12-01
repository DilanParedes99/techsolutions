// Copy de la página /agronext.
//
// Público: dueños, directores y gerentes de ranchos y agroexportadoras
// (berries, aguacate, hortalizas, cítricos, frutales, granos). Saben de campo,
// no de software: hablamos de hectáreas, kilos, cuadrillas y auditorías.
//
// Reglas (AgroNext está en etapa de demostración, sin clientes en producción):
// - Describir lo que el sistema HACE, no prometer resultados ("cero rechazos",
//   "auditorías en 2 horas") que no podemos respaldar con clientes reales.
// - Nada de testimonios, logotipos ni cifras de clientes.
// - Lo de inteligencia artificial va solo en `roadmap`, marcado "En desarrollo".
// - Sin tecnología interna (PHP, SQLite, MySQL): eso se habla en la demostración.

export const agroMeta = {
  title: "AgroNext — Sistema de gestión agrícola | techsolution",
  description:
    "Un solo sistema para el campo, el empaque, la nómina de cuadrillas, la inocuidad y los costos de tu operación agrícola. Solicita una demostración en vivo.",
};

export const agroNav = [
  { href: "#problemas", label: "Por qué" },
  { href: "#modulos", label: "Módulos" },
  { href: "#recorrido", label: "El sistema" },
  { href: "#implementacion", label: "Implementación" },
  { href: "/", label: "Inicio" },
];

// `short` se muestra en celular, donde la etiqueta completa no cabe en la barra.
export const agroCta = { label: "Solicita una demostración", short: "Pedir demo", href: "#demo" };

export const agroHero = {
  kicker: "AgroNext · Sistema de gestión agrícola",
  headline: "Controla cada hectárea, cada kilo y cada peso de tu operación",
  lead: "Un solo sistema para el campo, el empaque, la nómina de cuadrillas, la inocuidad y los costos. Pensado para productores y agroexportadoras de berries, aguacate, hortalizas, cítricos, frutales y granos.",
  secondaryLabel: "Ver el sistema",
  facts: [
    { value: "17+", label: "módulos integrados" },
    { value: "4", label: "niveles: empresa, rancho, campo y sector" },
    { value: "6", label: "perfiles de usuario" },
  ],
  image: { src: "/agronext/dashboard.jpg", alt: "Tablero de AgroNext con superficie productiva, cosecha acumulada, ventas y mermas" },
};

export const agroProblems = {
  kicker: "Por qué AgroNext",
  headline: "La información del campo vive en libretas, hojas de cálculo y chats",
  lead: "Y así nadie puede decir cuánto cuesta producir cada kilo.",
  items: [
    {
      icon: "chart",
      title: "No sabes cuánto te cuesta cada kilo",
      text: "Nómina, fertilizantes, agroquímicos, agua y maquinaria se registran por separado. Sumar el costo real por parcela toma días, si es que se logra.",
    },
    {
      icon: "shield",
      title: "Una cosecha a destiempo cuesta un embarque",
      text: "Cortar antes de que se cumplan los días de carencia puede terminar en un rechazo por residuos y en problemas con la certificación.",
    },
    {
      icon: "package",
      title: "Fugas en nómina y almacén",
      text: "Destajos sin control por sector, insumos que faltan sin explicación y tractores que se paran en plena cosecha por un servicio atrasado.",
    },
    {
      icon: "list",
      title: "Cada vez más trámites y auditorías",
      text: "Carta Porte, bitácoras de SENASICA, concesiones de CONAGUA y auditorías de GlobalGAP piden registros completos y a la mano.",
    },
  ],
};

export const agroStructure = {
  kicker: "Cómo se organiza",
  headline: "Toda tu operación, de la empresa a la parcela",
  lead: "AgroNext ordena la información en cuatro niveles. Cada sector es la unidad mínima de costo e inocuidad, y con un filtro ves los números de toda la empresa o de un solo cuadro.",
  levels: [
    { name: "Empresa", text: "Razón social, moneda y usuarios propios. Varias empresas en una cuenta, con su información separada." },
    { name: "Rancho", text: "Sus almacenes, su maquinaria y sus cuadrillas." },
    { name: "Campo", text: "Tipo de suelo, pozo o fuente de agua y condiciones del lugar." },
    { name: "Sector", text: "Cultivo, variedad, tipo de riego y etapa del cultivo." },
  ],
  image: { src: "/agronext/jerarquia.jpg", alt: "Pantalla de jerarquía de AgroNext: ranchos, campos y sectores con su cultivo, etapa y estatus de inocuidad" },
};

export const agroModules = {
  kicker: "Módulos",
  headline: "Todo lo que pasa en el rancho, en un solo sistema",
  lead: "Los módulos comparten la misma información: lo que se registra en el campo alimenta la nómina, el inventario, la trazabilidad y los costos.",
  groups: [
    {
      icon: "sprout",
      title: "Campo y producción",
      items: [
        "Etapa de cada sector: preparación, siembra, floración y cosecha",
        "Bitácora de corte por kilos, cajas y calidad",
        "Fertirriego con volumen, pH y conductividad, con alerta si el pH sale de rango",
        "Estaciones de clima con alerta de helada y grados día",
      ],
    },
    {
      icon: "shield",
      title: "Inocuidad y exportación",
      items: [
        "Recetario de agroquímicos con dosis por hectárea",
        "Control de horas de reingreso (REI) y días de carencia (PHI)",
        "Bloqueo de la cosecha mientras el sector está en carencia",
        "Lotes con código QR GS1 y límites de residuos por país de destino",
      ],
    },
    {
      icon: "snowflake",
      title: "Empaque y cadena de frío",
      items: [
        "Clasificación por variedad, calibre y tipo de caja",
        "Armado de tarimas con código único",
        "Temperatura en prefrío y en cámaras",
        "Estatus de cada tarima hasta el embarque",
      ],
    },
    {
      icon: "package",
      title: "Almacén y maquinaria",
      items: [
        "Inventario de insumos por almacén, con kardex",
        "Alerta cuando un insumo llega a su mínimo",
        "Horómetros y mantenimiento preventivo de tractores y equipos",
        "Catálogo y calificación de proveedores",
      ],
    },
    {
      icon: "users",
      title: "Nómina de campo",
      items: [
        "Pago por jornal, por destajo ($/kg) o mixto",
        "Cálculo con días trabajados, kilos cortados, bonos y deducciones",
        "Autorización y pago de cada recibo",
        "El costo de cada cuadrilla se carga al sector donde trabajó",
      ],
    },
    {
      icon: "chart",
      title: "Ventas, costos y normatividad",
      items: [
        "Clientes, órdenes de venta, cobranza y embarques",
        "Costo real por kilo y por sector, desglosado en seis rubros",
        "Valuación de cultivos bajo la norma NIF C-7",
        "Carta Porte 3.1, bitácoras SENASICA y control de pozos CONAGUA",
      ],
    },
  ],
};

export const agroTour = {
  kicker: "El sistema",
  headline: "Así se ve AgroNext por dentro",
  lead: "Pantallas reales del sistema, con datos de demostración.",
  screens: [
    {
      label: "Tablero",
      src: "/agronext/dashboard.jpg",
      text: "Superficie, cosecha, ventas cobradas, mermas y alertas, calculadas al momento para la empresa, el rancho o el sector que elijas.",
    },
    {
      label: "Producción",
      src: "/agronext/produccion.jpg",
      text: "Cada sector con su etapa, su estatus de inocuidad y sus bitácoras de cosecha y fertirriego.",
    },
    {
      label: "Inocuidad",
      src: "/agronext/recetas.jpg",
      text: "Recetas con dosis, horas de reingreso y días de carencia, y el historial de aplicaciones de cada sector.",
    },
    {
      label: "Trazabilidad",
      src: "/agronext/trazabilidad.jpg",
      text: "Del código QR del lote al rancho, el sector, las aplicaciones y los riegos que lo produjeron.",
    },
    {
      label: "Empaque",
      src: "/agronext/empaque.jpg",
      text: "Tarimas por calibre y tipo de caja, con su temperatura y su estatus en frío.",
    },
    {
      label: "Clima",
      src: "/agronext/clima.jpg",
      text: "Temperatura, humedad, punto de rocío y grados día de cada estación, con alerta de helada.",
    },
  ],
};

export const agroRoles = {
  kicker: "Perfiles",
  headline: "Cada quien ve lo que le toca",
  lead: "Seis perfiles listos para usar. La información financiera queda solo para quien debe verla, y cada gerente ve únicamente su rancho.",
  note: "Se usa desde el navegador y se instala en celulares y tabletas como una aplicación.",
  items: [
    { title: "Director general", text: "Ventas, costos y finanzas de toda la empresa." },
    { title: "Gerente de rancho", text: "Control completo de su rancho." },
    { title: "Ingeniero agrónomo", text: "Recetas, dosis, carencias y riegos." },
    { title: "Jefe de almacén", text: "Inventario, kardex y entrega de insumos." },
    { title: "Capataz", text: "Cosecha, pesaje y destajos de su cuadrilla." },
    { title: "Administrador", text: "Alta de empresas, usuarios y permisos." },
  ],
};

export const agroRollout = {
  kicker: "Implementación",
  headline: "Se arranca por etapas, sin detener el rancho",
  note: "En la demostración armamos contigo un calendario según el tamaño de tu operación.",
  steps: [
    { icon: "layers", title: "Estructura y accesos", text: "Damos de alta tus empresas, ranchos, campos, sectores y usuarios." },
    { icon: "sprout", title: "Campo, almacén y nómina", text: "Se instala en los celulares y tabletas del campo y empiezan los registros de cosecha, insumos y destajos." },
    { icon: "shield", title: "Inocuidad y cumplimiento", text: "Recetas, carencias, empaque, trazabilidad, Carta Porte y bitácoras." },
    { icon: "chart", title: "Costos y análisis", text: "Cierre del costo real por kilo y por sector, ciclo por ciclo." },
  ],
};

export const agroRoadmap = {
  kicker: "En desarrollo",
  headline: "Lo que viene: inteligencia artificial sobre tus propios datos",
  lead: "Estas funciones todavía no forman parte del sistema. Mientras más historial tenga tu operación en AgroNext, más útiles van a ser.",
  badge: "Próximamente",
  items: [
    { icon: "sparkles", title: "Detección de plagas con foto", text: "Identificar plagas y enfermedades con la cámara del celular y ligarlas a la receta indicada." },
    { icon: "snowflake", title: "Pronóstico de heladas y cosecha", text: "Anticipar heladas y estimar kilos y calibres antes del corte, con tu historial de clima y riego." },
    { icon: "message", title: "Registro por voz o WhatsApp", text: "Que el capataz dicte la cosecha del día y el sistema revise carencias, inventario y destajos." },
  ],
};

export const agroFaq = {
  kicker: "Preguntas",
  headline: "Lo que conviene saber antes de la demostración",
  items: [
    {
      q: "¿Puedo empezar con un solo rancho?",
      a: "Sí. Empiezas con lo que tienes y agregas campos, sectores, ranchos o empresas cuando lo necesites.",
    },
    {
      q: "¿Se puede usar en el campo, desde el celular?",
      a: "Sí. Funciona desde el navegador y se instala en celulares y tabletas como una aplicación.",
    },
    {
      q: "¿Mi información está separada de la de otras empresas?",
      a: "Sí. Cada empresa tiene su información aislada, y dentro de ella cada usuario ve solo lo que le permite su perfil.",
    },
    {
      q: "¿Pueden adaptarlo a mi forma de trabajar?",
      a: "Sí. Somos el equipo que desarrolla AgroNext, así que podemos ajustar módulos y reportes a cómo opera tu rancho.",
    },
    {
      q: "¿Cuánto cuesta?",
      a: "Depende del tamaño de tu operación y de los módulos que uses. Después de la demostración te damos una propuesta con números claros.",
    },
  ],
};

export const agroLeadForm = {
  kicker: "Demostración",
  headline: "Ve AgroNext funcionando con tu operación",
  lead: "Déjanos tus datos y agendamos una demostración en vivo por videollamada. Te contactamos en menos de 24 horas hábiles.",
  points: [
    "Sin costo y sin compromiso",
    "Recorremos el sistema con los perfiles que te interesan",
    "Tus datos no se comparten con nadie",
  ],
  fields: {
    name: "Tu nombre",
    phone: "WhatsApp o teléfono",
    email: "Correo electrónico",
    business: "Empresa y cultivo principal",
    businessPlaceholder: "Agrícola Los Altos · berries",
    message: "¿Qué te gustaría controlar mejor?",
    messagePlaceholder: "Costos por sector, nómina de cuadrillas, trazabilidad…",
    contactHint: "Déjanos al menos un teléfono o un correo.",
  },
  submitLabel: "Solicitar demostración",
  submittingLabel: "Enviando…",
  successMessage: "Recibimos tus datos. Te contactamos en menos de 24 horas hábiles para agendar la demostración.",
  errorMessage: "No se pudo enviar. Intenta de nuevo en un momento.",
};

export const agroClosing = {
  headline: "Controla cada hectárea, cada kilo y cada peso",
  lead: "Una demostración basta para saber si AgroNext le sirve a tu operación.",
};
