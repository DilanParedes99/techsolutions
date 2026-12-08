import { hero, site, examples } from "@/content";
import { AppMock, PhoneMock } from "./SiteMock";
import Icon from "./Icon";

// Hero en azul marino con fondo aurora: el texto a la izquierda y, a la
// derecha, los dos servicios con un mismo negocio de ejemplo: el sistema de
// pedidos en la computadora y la página en el celular, unidos por el aviso de
// un pedido que llegó desde la página.
export default function Hero() {
  const bakery = examples.find((e) => e.kind === "Panadería") ?? examples[0];

  return (
    <section id="top" className="on-dark aurora relative flex min-h-[100svh] flex-col overflow-hidden bg-dark pt-16 text-white">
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

        {/* El celular va a la izquierda, sobre el menú del sistema, para que
            los indicadores y la tabla con sus estados queden a la vista. */}
        <div role="img" aria-label={hero.imageLabel} className="enter enter-3 relative lg:col-span-6 md:pb-14">
          <AppMock app={hero.app} className="rounded-md md:ml-24" />
          <PhoneMock ex={bakery} className="absolute bottom-0 left-0 hidden origin-bottom-left scale-[0.85] md:block" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-md bg-white py-3 pl-3 pr-5 text-[#111827] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.6)] ring-1 ring-black/5 sm:left-auto">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-[#DCF7E6] text-[#0F7A3D]">
              <Icon name="message" size={18} />
            </span>
            <span className="leading-tight">
              <span className="block text-[13px] font-semibold">{hero.notice.title}</span>
              <span className="block text-[12px] text-[#6B7280]">{hero.notice.text}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
