import { faq as homeFaq } from "@/content";

export default function Faq({ data = homeFaq, id = "preguntas" }) {
  return (
    <section id={id} className="screen">
      <div className="wrap grid gap-12 md:grid-cols-12">
        <div data-reveal className="md:col-span-5">
          <p className="kicker">{data.kicker}</p>
          <h2 className="h2">{data.headline}</h2>
        </div>
        <div data-reveal-group className="md:col-span-6 md:col-start-7">
          {data.items.map((item, i) => (
            <details key={item.q} style={{ "--i": i }} className="faq-item group border-b border-line py-5 first:border-t">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-6 text-lg font-medium">
                {item.q}
                <span
                  className="grid h-8 w-8 shrink-0 place-items-center rounded-sm bg-accent-soft text-xl leading-none text-accent-deep transition-transform duration-200 ease-[var(--ease-out)] group-open:rotate-45"
                  aria-hidden
                >
                  +
                </span>
              </summary>
              <p className="faq-answer mt-3 max-w-xl leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
