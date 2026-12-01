import { site, nav as homeNav } from "@/content";
import Mark from "./Mark";

// Barra fija. Cada página le pasa su menú y su acción principal; los enlaces
// del menú llevan la ruta ("/#ejemplos") para funcionar también fuera del inicio.
export default function Header({
  nav = homeNav,
  cta = { label: site.primaryAction, href: "#cotizacion" },
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 on-dark border-b border-white/10 bg-dark text-white">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="/" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
          <Mark />
          {site.name}
        </a>
        <nav aria-label="Principal" className="hidden items-center gap-8 text-[15px] text-inv-muted lg:flex">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="transition-colors hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <a href={cta.href} className="btn-primary !h-11 shrink-0 !px-5 text-[15px]">
          {cta.short ? (
            <>
              <span className="sm:hidden">{cta.short}</span>
              <span className="hidden sm:inline">{cta.label}</span>
            </>
          ) : (
            cta.label
          )}
        </a>
      </div>
    </header>
  );
}
