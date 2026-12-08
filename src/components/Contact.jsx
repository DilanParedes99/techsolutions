import { leadForm } from "@/content";
import LeadForm from "./LeadForm";
import Icon from "./Icon";

// Sección de formulario. `source` se guarda en la hoja para distinguir de qué
// página llegó cada contacto (inicio o AgroNext).
export default function Contact({ copy = leadForm, source = "negocios", id = "cotizacion" }) {
  return (
    <section id={id} className="screen">
      <div className="wrap grid gap-12 lg:grid-cols-12">
        <div data-reveal className="lg:col-span-5">
          <p className="kicker">{copy.kicker}</p>
          <h2 className="h2">{copy.headline}</h2>
          <p className="lead mt-6">{copy.lead}</p>
          <ul className="mt-8 space-y-3">
            {copy.points.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-accent-soft text-accent-deep">
                  <Icon name="check" size={15} strokeWidth={2.5} />
                </span>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal className="rounded-md border border-line bg-surface p-6 lg:col-span-6 lg:col-start-7 md:p-10">
          <LeadForm copy={copy} source={source} />
        </div>
      </div>
    </section>
  );
}
