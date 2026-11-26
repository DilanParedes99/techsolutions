import { footer, site } from "@/content";

export default function Footer() {
  return (
    <footer className="px-6 py-10 border-t border-border">
      <div className="max-w-content mx-auto flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-muted">
        <span>
          <span className="font-display font-extrabold text-ink">
            {site.name}
            <span className="text-accent">.</span>
          </span>{" "}
          — {site.tagline}
        </span>
        <span>{footer.copy}</span>
      </div>
    </footer>
  );
}
