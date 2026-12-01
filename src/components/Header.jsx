import { site, nav } from "@/content";
import Mark from "./Mark";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-30 on-dark border-b border-white/10 bg-dark text-white">
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <a href="#top" className="flex items-center gap-2.5 text-lg font-semibold tracking-tight">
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
        <a href="#cotizacion" className="btn-primary !h-11 !px-5 text-[15px]">
          {site.primaryAction}
        </a>
      </div>
    </header>
  );
}
