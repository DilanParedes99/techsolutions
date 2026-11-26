import { audience } from "@/content";

export default function Audience() {
  return (
    <section className="px-6 py-20">
      <div className="max-w-content mx-auto text-center">
        <span className="eyebrow">{audience.eyebrow}</span>
        <h2 className="section-title">{audience.headline}</h2>
        <p className="mt-4 text-lg text-muted max-w-2xl mx-auto">{audience.subhead}</p>
        <ul className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
          {audience.businesses.map((b) => (
            <li
              key={b.name}
              className="rounded-2xl bg-surface border border-border shadow-card px-4 py-6 transition-transform hover:-translate-y-1"
            >
              <div className="text-4xl" aria-hidden>{b.emoji}</div>
              <p className="mt-3 font-semibold text-ink">{b.name}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8 text-muted">
          ¿Tu negocio no está en la lista? <a href="#contacto" className="font-semibold text-accent hover:underline">También te ayudamos.</a>
        </p>
      </div>
    </section>
  );
}
