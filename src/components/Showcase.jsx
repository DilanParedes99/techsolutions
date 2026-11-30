"use client";

import { useState } from "react";
import { showcase, examples } from "@/content";
import { BrowserMock, PhoneMock } from "./SiteMock";
import Icon from "./Icon";

// Ejemplos por giro: el visitante elige y ve la página en computadora y celular.
// Sin rotación automática.
export default function Showcase() {
  const [index, setIndex] = useState(0);
  const ex = examples[index];

  return (
    <section id="ejemplos" className="screen">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="kicker">{showcase.kicker}</p>
            <h2 className="h2">{showcase.headline}</h2>
          </div>
          <p className="lead lg:col-span-5 lg:col-start-8">{showcase.lead}</p>
        </div>

        <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="Elige un giro">
          {examples.map((e, i) => (
            <button
              key={e.kind}
              type="button"
              aria-pressed={i === index}
              onClick={() => setIndex(i)}
              className={`inline-flex h-11 items-center gap-2 rounded-sm border px-4 text-[15px] font-medium transition-colors ${
                i === index
                  ? "border-dark bg-dark text-white"
                  : "border-line bg-surface text-ink hover:border-dark/30"
              }`}
            >
              <Icon name={e.icon} size={18} />
              {e.kind}
            </button>
          ))}
        </div>

        <div className="relative mt-8 rounded-lg bg-dark px-5 pb-12 pt-8 md:px-12 md:pt-12">
          <div key={ex.kind} className="relative animate-[fadeIn_.3s_ease]">
            <BrowserMock ex={ex} className="md:mr-40" />
            <PhoneMock ex={ex} className="absolute -bottom-6 right-0 hidden md:block" />
          </div>
        </div>

        <p className="mt-6 text-[15px] text-muted">{showcase.note}</p>
      </div>
    </section>
  );
}
