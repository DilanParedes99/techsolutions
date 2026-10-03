// Todo el copy de la landing vive aquí, separado de los componentes.
// Cambiar texto no debería requerir tocar JSX ni lógica.

export const site = {
  name: "techsolution",
  tagline: "Software a la medida, sin las sorpresas del camino",
};

export const hero = {
  eyebrow: "// consultoría & desarrollo",
  headline: "Escribimos el código que tu negocio necesita.",
  subhead:
    "Equipo senior de desarrollo full-stack. De la primera reunión al primer deploy en producción, sin intermediarios ni vueltas.",
  ctaLabel: "Cuéntanos tu proyecto",
  terminal: {
    lines: [
      { prompt: "$", text: "techsolution init --client=tu-empresa" },
      { prompt: "›", text: "Arquitectura definida ✓" },
      { prompt: "›", text: "Sprint 1 planificado ✓" },
      { prompt: "$", text: "git push origin main" },
      { prompt: "✓", text: "Shipped.", success: true },
    ],
  },
};

export const services = [
  {
    id: "web",
    title: "Aplicaciones web",
    diff: "+",
    description:
      "Next.js, React y arquitecturas modernas. Rápidas de cargar, fáciles de mantener.",
  },
  {
    id: "backend",
    title: "APIs y backend",
    diff: "+",
    description:
      "Servicios robustos, bases de datos bien modeladas, integraciones sin fricción.",
  },
  {
    id: "legacy",
    title: "Modernización",
    diff: "-",
    description:
      "Sacamos deuda técnica de sistemas legacy sin detener tu operación.",
  },
  {
    id: "consulting",
    title: "Consultoría técnica",
    diff: "+",
    description:
      "Revisión de arquitectura, code review, decisiones de stack antes de que cuesten caro.",
  },
];

export const process = [
  {
    step: "01",
    title: "Descubrimiento",
    description: "Entendemos el problema real antes de proponer una solución.",
  },
  {
    step: "02",
    title: "Arquitectura",
    description: "Definimos stack, alcance y riesgos por escrito, antes de codear.",
  },
  {
    step: "03",
    title: "Construcción",
    description: "Sprints cortos, demos frecuentes, código que puedes auditar en cualquier momento.",
  },
  {
    step: "04",
    title: "Producción",
    description: "Deploy, monitoreo y soporte. El proyecto no termina en el merge.",
  },
];

export const leadForm = {
  eyebrow: "// contacto",
  headline: "¿Tienes un proyecto en mente?",
  subhead: "Cuéntanos qué necesitas. Respondemos en menos de 24 horas hábiles.",
  fields: {
    name: "Nombre",
    email: "Correo",
    message: "Cuéntanos brevemente tu proyecto",
  },
  submitLabel: "Enviar",
  submittingLabel: "Enviando...",
  successMessage: "Recibido. Te contactamos en menos de 24 horas hábiles.",
  errorMessage: "Algo falló al enviar el formulario. Intenta de nuevo o escríbenos directamente.",
};

export const footer = {
  copy: `© ${new Date().getFullYear()} techsolution. Todos los derechos reservados.`,
};
