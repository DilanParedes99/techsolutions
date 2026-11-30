import { hero, site, examples } from "@/content";
import { BrowserMock, PhoneMock } from "./SiteMock";

// Hero en azul marino: el texto a la izquierda y, a la derecha, la página de un
// negocio de ejemplo en computadora y en celular (lo que vendemos, a la vista).
export default function Hero() {
  return (
    <section id="top" className="on-dark grid-bg relative flex min-h-[100svh] flex-col overflow-hidden bg-dark pt-16 text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-1/4 h-[520px] w-[520px] rounded-full bg-glow/25 blur-[120px]"
      />
      <div className="wrap relative grid flex-1 items-center gap-14 py-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <p className="kicker-dark enter">{hero.kicker}</p>
          <h1 className="enter text-[2.6rem] leading-[1.03] tracking-display-xl md:text-[4rem]">
            {hero.headline}
          </h1>
          <p className="enter enter-2 mt-6 max-w-xl text-lg leading-relaxed text-inv-muted">{hero.lead}</p>
          <div className="enter enter-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#cotizacion" className="btn-primary">
              {site.primaryAction}
            </a>
            <a href="#ejemplos" className="btn-on-dark">
              {hero.secondaryLabel}
            </a>
          </div>
          <p className="enter enter-4 mt-6 text-[15px] text-white/80">{hero.fact}</p>
        </div>

        <div className="enter enter-3 relative lg:col-span-6">
          <BrowserMock ex={examples[0]} className="lg:mr-16" />
          <PhoneMock ex={examples[1]} className="absolute -bottom-10 right-0 hidden md:block" />
        </div>
      </div>
    </section>
  );
}
