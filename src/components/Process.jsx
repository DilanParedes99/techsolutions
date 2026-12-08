import { process } from "@/content";
import Icon from "./Icon";

// Cuatro pasos unidos por una línea, como un diagrama sencillo.
export default function Process() {
  return (
    <section className="screen">
      <div className="wrap">
        <div data-reveal className="max-w-2xl">
          <p className="kicker">{process.kicker}</p>
          <h2 className="h2">{process.headline}</h2>
        </div>
        <ol data-reveal-steps className="relative mt-14 grid gap-10 md:grid-cols-4 md:gap-6">
          <span aria-hidden className="step-line absolute left-0 right-0 top-6 hidden h-px bg-line md:block" />
          {process.steps.map((s, i) => (
            <li key={s.title} className="step relative" style={{ "--i": i }}>
              <span className="step-icon relative grid h-12 w-12 place-items-center rounded-full border border-line bg-surface text-accent-deep">
                <Icon name={s.icon} size={22} />
              </span>
              <p className="mt-5 text-sm text-muted">Paso {i + 1}</p>
              <h3 className="mt-1 text-xl font-medium">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
