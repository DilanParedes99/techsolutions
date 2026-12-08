import { benefits } from "@/content";
import Icon from "./Icon";

export default function Benefits() {
  return (
    <section id="incluye" className="screen">
      <div className="wrap">
        <div data-reveal className="max-w-2xl">
          <p className="kicker">{benefits.kicker}</p>
          <h2 className="h2">{benefits.headline}</h2>
        </div>
        <ul data-reveal-group className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.items.map((item, i) => (
            <li key={item.title} className="card" style={{ "--i": i }}>
              <span className="grid h-11 w-11 place-items-center rounded-sm bg-accent-soft text-accent-deep">
                <Icon name={item.icon} size={22} />
              </span>
              <h3 className="mt-5 text-xl font-medium">{item.title}</h3>
              <p className="mt-1.5 leading-relaxed text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
