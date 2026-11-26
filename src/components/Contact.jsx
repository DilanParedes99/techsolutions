import { leadForm } from "@/content";
import LeadForm from "./LeadForm";

export default function Contact() {
  return (
    <section id="contacto" className="px-6 py-20 bg-ink text-white">
      <div className="max-w-content mx-auto grid md:grid-cols-2 gap-14 items-start">
        <div>
          <span className="eyebrow !text-[#FDBA8C]">{leadForm.eyebrow}</span>
          <h2 className="font-display text-3xl md:text-5xl font-extrabold tracking-tight">
            {leadForm.headline}
          </h2>
          <p className="mt-5 text-lg text-white/80 max-w-md leading-relaxed">{leadForm.subhead}</p>
          <ul className="mt-8 space-y-3">
            {leadForm.reassurance.map((r) => (
              <li key={r} className="flex items-center gap-3 text-white/90">
                <span className="grid h-6 w-6 place-items-center rounded-full bg-success text-xs" aria-hidden>
                  ✓
                </span>
                {r}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl bg-surface p-6 md:p-8 text-ink shadow-phone">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
