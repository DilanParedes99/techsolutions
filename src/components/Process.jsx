import { process } from "@/content";

export default function Process() {
  return (
    <section className="px-6 py-20 border-t border-border">
      <div className="max-w-content mx-auto">
        <p className="font-mono text-sm text-accent mb-3">// cómo trabajamos</p>
        <h2 className="font-display text-3xl font-semibold text-ink mb-12 max-w-lg">
          Un proceso sin sorpresas
        </h2>
        <div className="grid md:grid-cols-4 gap-8">
          {process.map((p, i) => (
            <div key={p.step} className="relative">
              <span className="font-mono text-sm text-muted">{p.step}</span>
              <h3 className="font-display text-lg font-medium text-ink mt-2 mb-2">
                {p.title}
              </h3>
              <p className="text-sm text-muted leading-relaxed">
                {p.description}
              </p>
              {i < process.length - 1 && (
                <span
                  className="hidden md:block absolute top-1.5 right-[-1rem] w-8 h-px bg-border"
                  aria-hidden
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
