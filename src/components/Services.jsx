import { services } from "@/content";

export default function Services() {
  return (
    <section className="px-6 py-20 border-t border-border">
      <div className="max-w-content mx-auto">
        <p className="font-mono text-sm text-accent mb-3">// servicios</p>
        <h2 className="font-display text-3xl font-semibold text-ink mb-12 max-w-lg">
          Lo que construimos
        </h2>
        <div className="grid sm:grid-cols-2 gap-5">
          {services.map((s) => (
            <div
              key={s.id}
              className="rounded-lg border border-border bg-surface p-6 hover:bg-surface-hover transition-colors"
            >
              <div className="flex items-start gap-3">
                <span
                  className={`font-mono text-lg leading-none mt-0.5 ${
                    s.diff === "+" ? "text-add" : "text-remove"
                  }`}
                  aria-hidden
                >
                  {s.diff}
                </span>
                <div>
                  <h3 className="font-display text-lg font-medium text-ink mb-1.5">
                    {s.title}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">
                    {s.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
