// Secciones de la página /agronext. Todas leen su copy de src/content-agronext.js.
// Misma paleta y mismas clases que el inicio (wrap, screen, kicker, h2, card…).
import {
  agroHero,
  agroCta,
  agroProblems,
  agroStructure,
  agroModules,
  agroRoles,
  agroRollout,
  agroRoadmap,
} from "@/content-agronext";
import { ScreenFrame } from "../Frames";
import Icon from "../Icon";

function Head({ kicker, headline, lead, dark = false }) {
  return (
    <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
      <div className="lg:col-span-7">
        <p className={dark ? "kicker-dark" : "kicker"}>{kicker}</p>
        <h2 className="h2">{headline}</h2>
      </div>
      {lead && (
        <p className={`text-lg leading-relaxed lg:col-span-5 ${dark ? "text-inv-muted" : "text-muted"}`}>{lead}</p>
      )}
    </div>
  );
}

export function AgroHero() {
  const h = agroHero;
  return (
    <section id="top" className="on-dark aurora relative flex min-h-[100svh] flex-col overflow-hidden bg-dark pt-16 text-white">
      <div aria-hidden className="pointer-events-none absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-glow/20 blur-[120px]" />
      <div className="wrap relative grid flex-1 items-center gap-14 py-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="kicker-dark enter">{h.kicker}</p>
          <h1 className="enter text-[2.4rem] leading-[1.05] tracking-display-xl md:text-[3.4rem]">{h.headline}</h1>
          <p className="enter enter-2 mt-6 text-lg leading-relaxed text-inv-muted">{h.lead}</p>
          <div className="enter enter-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <a href={agroCta.href} className="btn-primary">
              {agroCta.label}
            </a>
            <a href="#recorrido" className="btn-on-dark">
              {h.secondaryLabel}
            </a>
          </div>
          <dl className="enter enter-4 mt-10 grid grid-cols-3 gap-4 border-t border-white/15 pt-6">
            {h.facts.map((f) => (
              <div key={f.label}>
                <dt className="sr-only">{f.label}</dt>
                <dd>
                  <span className="block text-3xl font-semibold tracking-display">{f.value}</span>
                  <span className="mt-1 block text-sm leading-snug text-inv-muted">{f.label}</span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="enter enter-3 lg:col-span-7">
          <ScreenFrame src={h.image.src} alt={h.image.alt} priority />
        </div>
      </div>
    </section>
  );
}

export function AgroProblems() {
  const p = agroProblems;
  return (
    <section id="problemas" className="screen">
      <div className="wrap">
        <Head {...p} />
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {p.items.map((item) => (
            <li key={item.title} className="card">
              <span className="grid h-11 w-11 place-items-center rounded-sm bg-accent-soft text-accent-deep">
                <Icon name={item.icon} size={22} />
              </span>
              <h3 className="mt-5 text-xl font-medium">{item.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// Los cuatro niveles como una escalera: cada uno vive dentro del anterior.
export function AgroStructure() {
  const s = agroStructure;
  return (
    <section className="screen">
      <div className="wrap grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <p className="kicker">{s.kicker}</p>
          <h2 className="h2">{s.headline}</h2>
          <p className="lead mt-6">{s.lead}</p>
          <ol className="mt-10 space-y-3">
            {s.levels.map((l, i) => (
              <li
                key={l.name}
                style={{ marginLeft: `${i * 1.25}rem` }}
                className="relative rounded-sm border border-line bg-surface px-4 py-3"
              >
                <p className="flex items-center gap-2 font-medium">
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-dark text-xs text-white">{i + 1}</span>
                  {l.name}
                </p>
                <p className="mt-1 text-[15px] leading-relaxed text-muted">{l.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="aurora aurora-soft rounded-lg bg-dark p-5 md:p-10 lg:col-span-7">
          <ScreenFrame src={s.image.src} alt={s.image.alt} />
        </div>
      </div>
    </section>
  );
}

export function AgroModules() {
  const m = agroModules;
  return (
    <section id="modulos" className="screen">
      <div className="wrap">
        <Head {...m} />
        <ul className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {m.groups.map((g) => (
            <li key={g.title} className="card">
              <span className="grid h-11 w-11 place-items-center rounded-sm bg-accent-soft text-accent-deep">
                <Icon name={g.icon} size={22} />
              </span>
              <h3 className="mt-5 text-xl font-medium">{g.title}</h3>
              <ul className="mt-4 space-y-2.5">
                {g.items.map((it) => (
                  <li key={it} className="flex gap-2.5 text-[15px] leading-relaxed text-muted">
                    <Icon name="check" size={16} strokeWidth={2.25} className="mt-1 shrink-0 text-accent-deep" />
                    {it}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function AgroRoles() {
  const r = agroRoles;
  return (
    <section className="on-dark aurora bg-dark py-24 text-white md:py-32">
      <div className="wrap">
        <Head {...r} dark />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-md border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {r.items.map((it) => (
            <li key={it.title} className="bg-dark p-6">
              <h3 className="text-lg font-medium">{it.title}</h3>
              <p className="mt-1.5 leading-relaxed text-inv-muted">{it.text}</p>
            </li>
          ))}
        </ul>
        <p className="mt-6 flex items-center gap-2.5 text-[15px] text-inv-muted">
          <Icon name="phone" size={18} className="text-glow" />
          {r.note}
        </p>
      </div>
    </section>
  );
}

export function AgroRollout() {
  const r = agroRollout;
  return (
    <section id="implementacion" className="py-24 md:py-32">
      <div className="wrap">
        <Head {...r} />
        <ol className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="absolute left-0 right-0 top-6 hidden h-px bg-line md:block" />
          {r.steps.map((s, i) => (
            <li key={s.title} className="relative">
              <span className="relative grid h-12 w-12 place-items-center rounded-full border border-line bg-surface text-accent-deep">
                <Icon name={s.icon} size={22} />
              </span>
              <p className="mt-5 text-sm text-muted">Etapa {i + 1}</p>
              <h3 className="mt-1 text-xl font-medium">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
        <p className="mt-12 text-[15px] text-muted">{r.note}</p>
      </div>
    </section>
  );
}

// Hoja de ruta: borde punteado y etiqueta visible para que nadie confunda
// estas funciones con algo que ya está disponible.
export function AgroRoadmap() {
  const r = agroRoadmap;
  return (
    <section className="py-24 md:py-32">
      <div className="wrap">
        <Head {...r} />
        <ul className="mt-12 grid gap-4 md:grid-cols-3">
          {r.items.map((it) => (
            <li key={it.title} className="rounded-md border border-dashed border-ink/25 p-6">
              <div className="flex items-center justify-between gap-4">
                <span className="grid h-11 w-11 place-items-center rounded-sm bg-bg text-muted ring-1 ring-line">
                  <Icon name={it.icon} size={22} />
                </span>
                <span className="rounded-full border border-line px-3 py-1 text-xs font-medium text-muted">{r.badge}</span>
              </div>
              <h3 className="mt-5 text-lg font-medium">{it.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{it.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
