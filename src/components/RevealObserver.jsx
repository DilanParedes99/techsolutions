"use client";

import { useEffect } from "react";

// Entradas al hacer scroll. Los componentes marcan bloques con atributos y este
// observador les pone data-in la primera vez que entran en pantalla; el CSS
// (globals.css, "Entradas al hacer scroll") hace el resto. Una sola vez por
// bloque, sin bibliotecas. Sin JavaScript el contenido se ve normal, porque el
// estado oculto solo aplica cuando <html> tiene la clase "js".
const SELECTOR = "[data-reveal], [data-reveal-group], [data-reveal-steps]";

export default function RevealObserver() {
  useEffect(() => {
    const els = document.querySelectorAll(`:is(${SELECTOR}):not([data-in])`);
    if (!("IntersectionObserver" in window)) {
      els.forEach((el) => el.setAttribute("data-in", ""));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -18% 0px", threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return null;
}
