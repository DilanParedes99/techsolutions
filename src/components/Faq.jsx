import { faq } from "@/content";

export default function Faq() {
  return (
    <section id="preguntas" className="px-6 py-20">
      <div className="max-w-3xl mx-auto">
        <div className="text-center">
          <span className="eyebrow">{faq.eyebrow}</span>
          <h2 className="section-title">{faq.headline}</h2>
        </div>
        <div className="mt-12 space-y-3">
          {faq.items.map((item) => (
            <details
              key={item.q}
              className="group rounded-2xl border border-border bg-surface px-6 py-5 shadow-card open:border-accent/40"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-lg font-bold text-ink">
                {item.q}
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent-soft text-accent transition-transform group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-muted leading-relaxed">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
