import { footer, site, nav, closing } from "@/content";
import Mark from "./Mark";

// Cierre en azul marino: la invitación con el botón principal y los enlaces.
export default function Footer() {
  return (
    <footer className="on-dark grid-bg bg-dark text-white">
      <div className="wrap py-20 md:py-28">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-8">
            <h2 className="h2">{closing.headline}</h2>
            <p className="mt-4 text-lg text-inv-muted">{closing.lead}</p>
          </div>
          <div className="md:col-span-4 md:text-right">
            <a href="#cotizacion" className="btn-primary w-full md:w-auto">
              {site.primaryAction}
            </a>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-6 border-t border-white/15 pt-8 md:flex-row md:items-center md:justify-between">
          <a href="#top" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
            <Mark />
            {site.name}
          </a>
          <nav aria-label="Pie de página" className="flex flex-wrap gap-x-7 text-[15px] text-inv-muted">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className="inline-flex min-h-11 items-center hover:text-white">
                {item.label}
              </a>
            ))}
          </nav>
          <p className="text-[13px] text-inv-muted">
            {footer.copy} · {site.tagline}
          </p>
        </div>
      </div>
    </footer>
  );
}
