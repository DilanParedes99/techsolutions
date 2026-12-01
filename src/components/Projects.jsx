import { projects } from "@/content";
import { PhoneFrame } from "./Frames";
import Icon from "./Icon";

// Proyectos reales: texto a un lado y las capturas del sitio publicado en
// celular del otro, sobre un panel negro.
export default function Projects() {
  return (
    <section id="proyectos" className="screen">
      <div className="wrap">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-6">
            <p className="kicker">{projects.kicker}</p>
            <h2 className="h2">{projects.headline}</h2>
          </div>
          <p className="lead lg:col-span-5 lg:col-start-8">{projects.lead}</p>
        </div>

        {projects.items.map((p) => (
          <article key={p.name} className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-muted">
                {p.kind} · {p.place}
              </p>
              <h3 className="mt-2 text-[1.75rem] leading-tight tracking-display md:text-[2.1rem]">{p.name}</h3>
              <p className="mt-1 text-lg text-accent-deep">Para {p.client}</p>
              <p className="mt-5 leading-relaxed text-muted">{p.summary}</p>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-deep">
                      <Icon name="check" size={13} strokeWidth={2.5} />
                    </span>
                    {f}
                  </li>
                ))}
              </ul>
              {p.url && (
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="link mt-8 inline-flex items-center gap-2">
                  {p.urlLabel}
                  <Icon name="external" size={16} />
                </a>
              )}
            </div>

            <div className="grid-bg rounded-lg bg-dark px-6 py-10 md:px-12 lg:col-span-7">
              <div className="mx-auto grid max-w-[560px] grid-cols-2 items-start gap-5 md:gap-8">
                {p.screens.map((s, i) => (
                  <PhoneFrame key={s.src} src={s.src} alt={s.alt} className={i % 2 ? "mt-10" : ""} />
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
