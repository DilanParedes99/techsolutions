import { productTeaser as t } from "@/content";
import { ScreenFrame } from "./Frames";
import Icon from "./Icon";

// Banda negra del inicio que presenta AgroNext y lleva a su página.
// Es un aviso corto a propósito: el detalle vive en /agronext.
export default function ProductTeaser() {
  return (
    <section id="agronext" className="on-dark aurora overflow-hidden bg-dark py-24 text-white md:py-32">
      <div className="wrap grid gap-14 lg:grid-cols-12 lg:items-center">
        <div data-reveal className="lg:col-span-5">
          <p className="kicker-dark">{t.kicker}</p>
          <p className="text-[3rem] font-semibold leading-none tracking-display-xl md:text-[4rem]">{t.name}</p>
          <h2 className="mt-5 text-2xl leading-snug tracking-display md:text-[1.9rem]">{t.headline}</h2>
          <p className="mt-5 text-lg leading-relaxed text-inv-muted">{t.lead}</p>
          <ul className="mt-7 space-y-3">
            {t.points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <Icon name="check" size={18} strokeWidth={2.25} className="shrink-0 text-glow" />
                {p}
              </li>
            ))}
          </ul>
          <a href={t.href} className="btn-primary mt-9">
            {t.cta}
            <Icon name="arrow" size={18} />
          </a>
        </div>
        <div data-reveal className="lg:col-span-7">
          <ScreenFrame src={t.image.src} alt={t.image.alt} />
        </div>
      </div>
    </section>
  );
}
