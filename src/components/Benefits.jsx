import { benefits } from "@/content";

export default function Benefits() {
  return (
    <section id="beneficios" className="px-6 py-20 bg-surface-alt">
      <div className="max-w-content mx-auto">
        <span className="eyebrow">{benefits.eyebrow}</span>
        <h2 className="section-title max-w-2xl">{benefits.headline}</h2>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {benefits.items.map((b) => (
            <div key={b.title} className="rounded-2xl bg-surface p-6 shadow-card">
              <div className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-2xl" aria-hidden>
                {b.icon}
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-ink">{b.title}</h3>
              <p className="mt-2 text-muted leading-relaxed">{b.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
