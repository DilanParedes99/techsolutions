import { leadForm } from "@/content";
import LeadForm from "./LeadForm";

export default function Contact() {
  return (
    <section id="contacto" className="px-6 py-20 border-t border-border">
      <div className="max-w-content mx-auto grid md:grid-cols-2 gap-14 items-start">
        <div>
          <p className="font-mono text-sm text-accent mb-3">{leadForm.eyebrow}</p>
          <h2 className="font-display text-3xl font-semibold text-ink mb-4">
            {leadForm.headline}
          </h2>
          <p className="text-muted max-w-sm">{leadForm.subhead}</p>
        </div>
        <div className="rounded-lg border border-border bg-surface p-6 md:p-8">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
