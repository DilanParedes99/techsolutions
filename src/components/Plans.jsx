import { plans } from "@/content";
import Icon from "./Icon";

export default function Plans() {
  return (
    <section id="paquetes" className="screen">
      <div className="wrap">
        <div data-reveal className="max-w-2xl">
          <p className="kicker">{plans.kicker}</p>
          <h2 className="h2">{plans.headline}</h2>
          <p className="lead mt-6">{plans.lead}</p>
        </div>

        <ol data-reveal-group className="mt-12 grid gap-4 md:grid-cols-3">
          {plans.items.map((p, i) => {
            const featured = Boolean(p.badge);
            return (
              <li
                key={p.name}
                style={{ "--i": i }}
                className={`flex flex-col rounded-md p-7 md:p-8 ${
                  featured ? "on-dark bg-dark text-white" : "border border-line bg-surface"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className={`text-sm ${featured ? "text-inv-muted" : "text-muted"}`}>Paso {i + 1}</span>
                  {p.badge && (
                    <span className="rounded-sm bg-accent px-2.5 py-1 text-xs font-medium text-on-accent">{p.badge}</span>
                  )}
                </div>
                <h3 className="mt-3 text-2xl tracking-display">{p.name}</h3>
                <p className={`mt-1 ${featured ? "text-inv-muted" : "text-muted"}`}>{p.for}</p>
                <ul className={`mt-6 space-y-3 border-t pt-6 ${featured ? "border-white/15" : "border-line"}`}>
                  {p.features.map((f) => (
                    <li key={f} className="flex gap-3 leading-snug">
                      <Icon
                        name="check"
                        size={18}
                        strokeWidth={2.25}
                        className={`mt-0.5 shrink-0 ${featured ? "text-glow" : "text-accent-deep"}`}
                      />
                      {f}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        <p className="mt-8 text-muted">
          {plans.note}{" "}
          <a href="#cotizacion" className="link">
            Escríbenos
          </a>
        </p>
      </div>
    </section>
  );
}
