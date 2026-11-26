import { hero } from "@/content";
import PhoneShowcase from "./PhoneShowcase";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 pt-16 pb-20 md:pt-24 md:pb-28">
      {/* Manchas de color de fondo, puramente decorativas */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-accent-soft blur-3xl opacity-70"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 -left-32 h-80 w-80 rounded-full bg-teal-soft blur-3xl opacity-70"
      />

      <div className="relative max-w-content mx-auto grid md:grid-cols-[1.15fr_1fr] gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-teal-soft px-4 py-1.5 text-sm font-semibold text-teal">
            <span aria-hidden>🏪</span>
            {hero.eyebrow}
          </span>
          <h1 className="mt-6 font-display text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight text-ink">
            {hero.headline}
          </h1>
          <p className="mt-6 text-lg text-muted max-w-xl leading-relaxed">{hero.subhead}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#contacto" className="btn-primary text-lg">
              {hero.ctaLabel}
              <span aria-hidden>→</span>
            </a>
            <a href="#paquetes" className="btn-secondary text-lg">
              {hero.secondaryCtaLabel}
            </a>
          </div>

          <ul className="mt-9 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-ink/80">
            {hero.highlights.map((h) => (
              <li key={h} className="flex items-center gap-2">
                <span className="grid h-5 w-5 place-items-center rounded-full bg-success text-[11px] text-white" aria-hidden>
                  ✓
                </span>
                {h}
              </li>
            ))}
          </ul>
        </div>

        <PhoneShowcase examples={hero.showcase} />
      </div>
    </section>
  );
}
