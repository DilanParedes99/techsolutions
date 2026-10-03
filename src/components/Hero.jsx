import { hero } from "@/content";
import Terminal from "./Terminal";

export default function Hero() {
  return (
    <section className="relative px-6 pt-28 pb-20 md:pt-36 md:pb-28">
      <div className="max-w-content mx-auto grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="font-mono text-sm text-accent mb-5">{hero.eyebrow}</p>
          <h1 className="font-display text-4xl md:text-5xl font-semibold leading-[1.1] tracking-tight text-ink">
            {hero.headline}
          </h1>
          <p className="mt-6 text-lg text-muted max-w-md">{hero.subhead}</p>
          <a
            href="#contacto"
            className="inline-flex items-center gap-2 mt-9 px-6 py-3 rounded-md bg-accent hover:bg-accent-hover transition-colors font-medium text-white"
          >
            {hero.ctaLabel}
            <span aria-hidden>→</span>
          </a>
        </div>
        <Terminal lines={hero.terminal.lines} />
      </div>
    </section>
  );
}
