import { site } from "@/content";

// Botón flotante. Solo aparece cuando site.whatsapp tiene un número en content.js.
export default function WhatsAppButton() {
  if (!site.whatsapp) return null;
  const href = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(site.whatsappMessage)}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 z-30 inline-flex items-center gap-2 rounded-full bg-whatsapp px-5 py-3.5 font-semibold text-white shadow-phone transition-transform hover:scale-105"
    >
      <span aria-hidden className="text-xl">💬</span>
      <span className="hidden sm:inline">Escríbenos por WhatsApp</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
