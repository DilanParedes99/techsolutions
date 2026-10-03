import { footer, site } from "@/content";

export default function Footer() {
  return (
    <footer className="px-6 py-10 border-t border-border">
      <div className="max-w-content mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-muted">
        <span className="font-mono">{site.name}</span>
        <span>{footer.copy}</span>
      </div>
    </footer>
  );
}
