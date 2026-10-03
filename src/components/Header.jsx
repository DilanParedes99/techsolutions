import { site } from "@/content";

export default function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-border bg-bg/80 backdrop-blur">
      <div className="max-w-content mx-auto px-6 h-16 flex items-center justify-between">
        <span className="font-display font-semibold text-ink">{site.name}</span>
        <a
          href="#contacto"
          className="text-sm px-4 py-2 rounded-md border border-border hover:border-accent hover:text-accent transition-colors"
        >
          Contacto
        </a>
      </div>
    </header>
  );
}
