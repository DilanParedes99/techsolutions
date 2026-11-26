import { site, nav } from "@/content";

export default function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-border bg-bg/85 backdrop-blur">
      <div className="max-w-content mx-auto px-6 h-16 flex items-center justify-between gap-6">
        <a href="#" className="font-display text-xl font-extrabold text-ink">
          {site.name}
          <span className="text-accent">.</span>
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-muted">
          {nav.map((item) => (
            <a key={item.href} href={item.href} className="hover:text-accent transition-colors">
              {item.label}
            </a>
          ))}
        </nav>
        <a href="#contacto" className="btn-primary !px-5 !py-2.5 text-sm">
          Cotiza gratis
        </a>
      </div>
    </header>
  );
}
