"use client";

import { useState } from "react";
import Image from "next/image";
import { projects } from "@/content";
import Icon from "./Icon";

// Proyectos reales como "caso destacado con lista": a la izquierda la lista
// de proyectos y a la derecha el elegido en grande, con sus capturas sobre un
// panel azul marino. Funciona bien hasta unos 6 proyectos.
export default function Projects() {
  const [index, setIndex] = useState(0);
  const p = projects.items[index];

  return (
    <section id="proyectos" className="screen">
      <div className="wrap">
        <div data-reveal className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="kicker">{projects.kicker}</p>
            <h2 className="h2">{projects.headline}</h2>
          </div>
          <p className="lead lg:col-span-5 lg:col-start-8">{projects.lead}</p>
        </div>

        <div data-reveal className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-start">
          <div role="group" aria-label="Elige un proyecto" className="flex flex-col border-t border-line lg:col-span-4">
            {projects.items.map((item, i) => {
              const on = i === index;
              return (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={on}
                  aria-controls="proyecto-destacado"
                  onClick={() => setIndex(i)}
                  className={`flex flex-col gap-1 border-b border-l-[3px] border-b-line px-5 py-5 text-left transition-colors ${
                    on ? "border-l-accent bg-surface" : "border-l-transparent hover:bg-surface/60"
                  }`}
                >
                  <span className="text-[13px] font-medium text-accent-deep">{item.kind}</span>
                  <span className="text-xl leading-tight tracking-tight">{item.name}</span>
                </button>
              );
            })}
          </div>

          <article
            id="proyecto-destacado"
            aria-live="polite"
            className="overflow-hidden rounded-lg border border-line bg-surface lg:col-span-8"
          >
            <div key={p.name} className="animate-[fadeIn_.45s_ease-out]">
              <Media media={p.media} />

              <div className="grid gap-8 p-6 md:grid-cols-2 md:p-10">
                <div>
                  <p className="text-sm font-medium text-muted">
                    {p.kind} · {p.place}
                  </p>
                  <h3 className="mt-2 text-[1.75rem] leading-tight tracking-display md:text-[2rem]">{p.name}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{p.summary}</p>
                  <a
                    href={p.url}
                    {...(p.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="link mt-6 inline-flex items-center gap-2"
                  >
                    {p.urlLabel}
                    <Icon name={p.external ? "external" : "arrow"} size={16} />
                  </a>
                </div>
                <ul className="space-y-3">
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3">
                      <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-deep">
                        <Icon name="check" size={13} strokeWidth={2.5} />
                      </span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

// Capturas del proyecto, ancladas abajo del panel: una ventana de navegador,
// uno o dos celulares, o ambos. La altura es fija para que el panel no
// brinque al cambiar de proyecto.
function Media({ media }) {
  const { desktop, phones = [] } = media;
  return (
    <div className="aurora aurora-soft flex h-[280px] items-end justify-center gap-6 bg-dark px-6 pt-8 sm:h-[380px] md:px-10">
      {desktop && (
        <figure className="w-full max-w-[600px] overflow-hidden rounded-t-md bg-[#1C2740] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
          <div aria-hidden className="flex h-7 items-center gap-1.5 px-3">
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
            <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          </div>
          <Image
            src={desktop.src}
            alt={desktop.alt}
            width={desktop.width}
            height={desktop.height}
            sizes="(min-width: 1024px) 600px, 90vw"
            className="block h-auto w-full"
          />
        </figure>
      )}
      {phones.map((ph, i) => (
        <figure
          key={ph.src}
          className={`w-[150px] shrink-0 overflow-hidden rounded-t-[1.6rem] border-[6px] border-b-0 border-[#1C2740] bg-[#1C2740] shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)] sm:w-[180px] ${
            desktop ? "hidden sm:block" : ""
          } ${!desktop && i > 0 ? "mb-[-40px]" : ""}`}
        >
          <Image
            src={ph.src}
            alt={ph.alt}
            width={780}
            height={1688}
            sizes="180px"
            className="block h-auto w-full rounded-t-[1.1rem]"
          />
        </figure>
      ))}
    </div>
  );
}
