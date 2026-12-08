"use client";

import { useState } from "react";
import { showcase, examples, customSoftware } from "@/content";
import { AppMock, BrowserMock, PhoneMock } from "./SiteMock";
import Icon from "./Icon";

// Ejemplos en dos pestañas: páginas para negocios (por giro, en computadora y
// celular) y software a la medida (la pantalla de un sistema). Sin rotación
// automática: el visitante elige.
export default function Showcase() {
  const [modeId, setModeId] = useState(showcase.modes[0].id);
  const [index, setIndex] = useState(0);
  const mode = showcase.modes.find((m) => m.id === modeId);
  const isSoftware = modeId === "software";
  const list = isSoftware ? customSoftware : examples;
  const current = list[Math.min(index, list.length - 1)];

  const chooseMode = (id) => {
    setModeId(id);
    setIndex(0);
  };

  return (
    <section id="ejemplos" className="screen">
      <div className="wrap">
        <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="kicker">{showcase.kicker}</p>
            <h2 className="h2">{showcase.headline}</h2>
          </div>
          <p className="lead lg:col-span-5 lg:col-start-8">{mode.lead}</p>
        </div>

        <div data-reveal className="mt-10 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Tipo de proyecto" className="inline-flex self-start rounded-md bg-line p-1">
            {showcase.modes.map((m) => (
              <button
                key={m.id}
                type="button"
                aria-pressed={m.id === modeId}
                onClick={() => chooseMode(m.id)}
                className={`h-11 rounded-sm px-4 text-[15px] font-medium transition-colors sm:px-5 ${
                  m.id === modeId ? "bg-surface text-ink shadow-sm" : "text-muted hover:text-ink"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2" role="group" aria-label={isSoftware ? "Elige un sistema" : "Elige un giro"}>
            {list.map((e, i) => {
              const label = isSoftware ? e.label : e.kind;
              const on = e === current;
              return (
                <button
                  key={label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setIndex(i)}
                  className={`inline-flex h-11 items-center gap-2 rounded-sm border px-4 text-[15px] font-medium transition-colors ${
                    on ? "border-dark bg-dark text-white" : "border-line bg-surface text-ink hover:border-dark/30"
                  }`}
                >
                  {!isSoftware && <Icon name={e.icon} size={18} />}
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {isSoftware ? (
          <div key={current.label} className="mt-8 grid animate-[fadeIn_.45s_ease-out] gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-4">
              <h3 className="text-[1.6rem] leading-tight tracking-display">{current.title}</h3>
              <p className="mt-4 leading-relaxed text-muted">{current.text}</p>
              <ul className="mt-6 space-y-3">
                {current.points.map((pt) => (
                  <li key={pt} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-deep">
                      <Icon name="check" size={13} strokeWidth={2.5} />
                    </span>
                    {pt}
                  </li>
                ))}
              </ul>
            </div>
            <div className="aurora aurora-soft rounded-lg bg-dark px-4 pt-6 sm:px-8 sm:pt-8 lg:col-span-8">
              <AppMock app={current} />
            </div>
          </div>
        ) : (
          <div className="aurora aurora-soft mt-8 rounded-lg bg-dark px-5 pb-12 pt-8 md:px-12 md:pt-12">
            <div key={current.kind} className="relative animate-[fadeIn_.45s_ease-out]">
              <BrowserMock ex={current} className="md:mr-40" />
              <PhoneMock ex={current} className="absolute -bottom-6 right-0 hidden md:block" />
            </div>
          </div>
        )}

        <p className="mt-6 text-[15px] text-muted">{mode.note}</p>
      </div>
    </section>
  );
}
