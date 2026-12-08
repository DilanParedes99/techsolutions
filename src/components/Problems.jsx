import { problems } from "@/content";

// Banda oscura: el problema a la izquierda, los tres casos numerados a la derecha.
export default function Problems() {
  return (
    <section className="on-dark screen bg-dark text-white">
      <div className="wrap grid gap-14 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-5">
          <p className="kicker-dark">{problems.kicker}</p>
          <h2 className="h2">{problems.headline}</h2>
          <p className="mt-6 text-lg text-inv-muted">{problems.lead}</p>
        </div>
        <ol data-reveal-group className="lg:col-span-6 lg:col-start-7">
          {problems.items.map((item, i) => (
            <li key={item.title} style={{ "--i": i }} className="grid grid-cols-[3rem_1fr] border-t border-white/15 py-8 last:border-b">
              <span className="text-sm font-medium text-glow">0{i + 1}</span>
              <div>
                <h3 className="text-2xl tracking-display">{item.title}</h3>
                <p className="mt-2 leading-relaxed text-inv-muted">{item.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
