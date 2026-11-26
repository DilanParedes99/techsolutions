import { plans } from "@/content";

export default function Plans() {
  return (
    <section id="paquetes" className="px-6 py-20">
      <div className="max-w-content mx-auto">
        <div className="text-center">
          <span className="eyebrow">{plans.eyebrow}</span>
          <h2 className="section-title max-w-3xl mx-auto">{plans.headline}</h2>
          <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">{plans.subhead}</p>
        </div>

        <div className="mt-14 grid md:grid-cols-3 gap-6 items-stretch">
          {plans.items.map((p, i) => (
            <div
              key={p.name}
              className={`relative flex flex-col rounded-3xl p-7 ${
                p.highlight
                  ? "bg-ink text-white shadow-phone md:-translate-y-3"
                  : "bg-surface border border-border shadow-card"
              }`}
            >
              {p.badge && (
                <span className="absolute -top-3 left-7 rounded-full bg-accent px-3 py-1 text-xs font-bold uppercase tracking-wide text-white">
                  {p.badge}
                </span>
              )}
              <span className={`text-sm font-semibold ${p.highlight ? "text-[#FDBA8C]" : "text-accent"}`}>
                Paso {i + 1}
              </span>
              <h3 className="mt-1 font-display text-2xl font-extrabold">{p.name}</h3>
              <p className={`mt-1 ${p.highlight ? "text-white/75" : "text-muted"}`}>{p.for}</p>
              <ul className="mt-6 space-y-3 flex-1">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span
                      className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[11px] ${
                        p.highlight ? "bg-white text-ink" : "bg-success text-white"
                      }`}
                      aria-hidden
                    >
                      ✓
                    </span>
                    <span className={p.highlight ? "text-white/90" : "text-ink"}>{f}</span>
                  </li>
                ))}
              </ul>
              <a
                href="#contacto"
                className={`mt-8 ${p.highlight ? "btn-primary" : "btn-secondary"}`}
              >
                {plans.ctaLabel}
              </a>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-muted">{plans.note}</p>
      </div>
    </section>
  );
}
