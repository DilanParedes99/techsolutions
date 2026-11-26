import { problems } from "@/content";

export default function Problems() {
  return (
    <section className="px-6 py-20 bg-ink text-white">
      <div className="max-w-content mx-auto">
        <span className="eyebrow !text-[#FDBA8C]">{problems.eyebrow}</span>
        <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight max-w-2xl">
          {problems.headline}
        </h2>
        <div className="mt-12 grid md:grid-cols-3 gap-5">
          {problems.items.map((p) => (
            <div key={p.title} className="rounded-2xl bg-white/5 border border-white/10 p-6">
              <div className="text-3xl" aria-hidden>{p.icon}</div>
              <h3 className="mt-4 font-display text-lg font-bold">{p.title}</h3>
              <p className="mt-2 text-white/75 leading-relaxed">{p.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 text-lg font-medium text-white/90">
          Una página web resuelve las tres cosas. <a href="#beneficios" className="text-[#FDBA8C] underline underline-offset-4 hover:text-white">Te mostramos cómo ↓</a>
        </p>
      </div>
    </section>
  );
}
