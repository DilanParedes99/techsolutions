import { process } from "@/content";

export default function Process() {
  return (
    <section className="px-6 py-20 bg-surface-alt">
      <div className="max-w-content mx-auto">
        <span className="eyebrow">{process.eyebrow}</span>
        <h2 className="section-title">{process.headline}</h2>
        <ol className="mt-12 grid md:grid-cols-4 gap-8">
          {process.steps.map((p, i) => (
            <li key={p.step} className="relative">
              <span className="grid h-12 w-12 place-items-center rounded-full bg-accent font-display text-xl font-extrabold text-white">
                {p.step}
              </span>
              {i < process.steps.length - 1 && (
                <span
                  className="hidden md:block absolute top-6 left-16 right-0 border-t-2 border-dashed border-accent/30"
                  aria-hidden
                />
              )}
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{p.title}</h3>
              <p className="mt-2 text-muted leading-relaxed">{p.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
