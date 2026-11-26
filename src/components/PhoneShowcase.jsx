"use client";

import { useEffect, useState } from "react";

const ROTATE_MS = 3500;

/**
 * Celular dibujado con CSS que muestra, uno tras otro, ejemplos de cómo
 * se vería la página de distintos negocios. Sin imágenes: carga instantánea.
 */
export default function PhoneShowcase({ examples }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % examples.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, examples.length]);

  const ex = examples[index];

  return (
    <div
      className="flex flex-col items-center"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="relative w-[270px] rounded-[2.6rem] border-[10px] border-ink bg-ink shadow-phone">
        <div className="absolute left-1/2 top-2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-ink" aria-hidden />
        <div
          key={ex.kind}
          className="h-[530px] overflow-hidden rounded-[2rem] bg-white animate-[fadeIn_.5s_ease]"
          aria-live="polite"
          aria-label={`Ejemplo de página para ${ex.kind}`}
        >
          {/* Portada del negocio */}
          <div className="px-5 pt-10 pb-6 text-white" style={{ backgroundColor: ex.color }}>
            <div className="text-4xl" aria-hidden>{ex.emoji}</div>
            <p className="mt-3 font-display text-xl font-extrabold leading-tight">{ex.name}</p>
            <p className="mt-1 text-sm opacity-90">{ex.tagline}</p>
            <div className="mt-3 flex items-center gap-1 text-xs">
              <span aria-hidden>⭐</span>
              <span className="opacity-90">Reseñas en Google</span>
            </div>
          </div>

          <div className="px-5 py-4 space-y-2.5">
            {ex.items.map((item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-xl border border-border px-3 py-2.5 text-sm text-ink"
              >
                {item}
                <span className="text-muted" aria-hidden>›</span>
              </div>
            ))}
            <div className="flex gap-2 pt-1 text-[11px] text-muted">
              <span className="rounded-full bg-surface-alt px-2.5 py-1">📍 Cómo llegar</span>
              <span className="rounded-full bg-surface-alt px-2.5 py-1">🕒 Abierto hoy</span>
            </div>
          </div>

          <div className="px-5">
            <div className="rounded-full py-3 text-center text-sm font-semibold text-white" style={{ backgroundColor: ex.color }}>
              {ex.button}
            </div>
            <div className="mt-2 rounded-full bg-whatsapp py-3 text-center text-sm font-semibold text-white">
              💬 Escríbenos por WhatsApp
            </div>
          </div>
        </div>
      </div>

      {/* Selector de ejemplos */}
      <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Ver ejemplo de negocio">
        {examples.map((e, i) => (
          <button
            key={e.kind}
            type="button"
            aria-pressed={i === index}
            onClick={() => {
              setIndex(i);
              setPaused(true);
            }}
            className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
              i === index
                ? "bg-ink text-white"
                : "bg-surface border border-border text-muted hover:text-ink"
            }`}
          >
            <span aria-hidden>{e.emoji}</span> {e.kind}
          </button>
        ))}
      </div>
    </div>
  );
}
