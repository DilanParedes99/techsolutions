"use client";

import { useState } from "react";
import { agroTour } from "@/content-agronext";
import { ScreenFrame } from "../Frames";

// Recorrido por pantallas reales: el visitante elige una pestaña. Sin rotación
// automática (mismo criterio que los ejemplos del inicio).
export default function AgroTour() {
  const [index, setIndex] = useState(0);
  const screen = agroTour.screens[index];

  return (
    <section id="recorrido" className="screen">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="kicker">{agroTour.kicker}</p>
            <h2 className="h2">{agroTour.headline}</h2>
          </div>
          <p className="lead lg:col-span-5">{agroTour.lead}</p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Elige una pantalla">
          {agroTour.screens.map((s, i) => (
            <button
              key={s.label}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`inline-flex h-11 items-center rounded-sm border px-4 text-[15px] font-medium transition-colors ${
                i === index ? "border-dark bg-dark text-white" : "border-line bg-surface text-ink hover:border-dark/30"
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        <div className="aurora aurora-soft mt-8 rounded-lg bg-dark p-5 md:p-10">
          <div key={screen.src} className="mx-auto max-w-[1024px] animate-[fadeIn_.45s_ease-out]">
            <ScreenFrame src={screen.src} alt={`Pantalla de ${screen.label} en AgroNext`} sizes="(min-width: 1100px) 1024px, 100vw" />
            <p className="mt-5 max-w-3xl text-[15px] leading-relaxed text-white/85" aria-live="polite">
              <span className="font-medium text-white">{screen.label}.</span> {screen.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
