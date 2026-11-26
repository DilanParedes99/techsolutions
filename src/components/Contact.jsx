import { leadForm } from "@/content";
import LeadForm from "./LeadForm";
import Icon from "./Icon";

export default function Contact() {
  return (
    <section id="cotizacion" className="screen">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="kicker">{leadForm.kicker}</p>
          <h2 className="h2">{leadForm.headline}</h2>
          <p className="lead mt-6">{leadForm.lead}</p>
          <ul className="mt-8 space-y-3">
            {leadForm.points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span className="grid h-7 w-7 place-items-center rounded-full bg-accent-soft text-accent-deep">
                  <Icon name="check" size={15} strokeWidth={2.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-md border border-line bg-surface p-6 lg:col-span-6 lg:col-start-7 md:p-10">
          <LeadForm />
        </div>
      </div>
    </section>
  );
}
