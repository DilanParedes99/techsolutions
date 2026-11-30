"use client";

import { useEffect, useState } from "react";

// TEMPORAL: selector para comparar paletas en desarrollo. Solo se muestra con
// `npm run dev`. Cuando se elija una paleta, se fija en globals.css y se borra
// este componente.
const OPTIONS = [
  { id: "a", label: "A", title: "60 blanco · 30 negro · 10 burdeos", swatch: ["#FFFFFF", "#0A0A0A", "#6D001A"] },
  { id: "b", label: "B", title: "60 blanco · 30 burdeos · 10 negro", swatch: ["#FFFFFF", "#6D001A", "#0A0A0A"] },
  { id: "c", label: "C", title: "60 negro · 30 burdeos · 10 blanco", swatch: ["#0A0A0A", "#6D001A", "#FFFFFF"] },
  { id: "t", label: "Anterior", title: "60 gris claro · 30 azul marino · 10 turquesa", swatch: ["#F6F8FB", "#0B1B33", "#0EA5A4"] },
];

export default function PaletteSwitcher() {
  const [active, setActive] = useState("a");

  useEffect(() => {
    const fromUrl = new URLSearchParams(location.search).get("paleta");
    const saved = fromUrl || localStorage.getItem("paleta") || "a";
    apply(saved);
  }, []);

  function apply(id) {
    document.documentElement.dataset.palette = id;
    localStorage.setItem("paleta", id);
    setActive(id);
  }

  if (process.env.NODE_ENV === "production") return null;

  return (
    <div
      role="group"
      aria-label="Probar paleta de colores"
      className="fixed bottom-4 left-4 z-50 flex items-center gap-1 rounded-md border border-black/10 bg-white p-1.5 text-[13px] text-[#0A0A0A] shadow-lg"
    >
      <span className="px-2 font-medium">Paleta</span>
      {OPTIONS.map((o) => (
        <button
          key={o.id}
          type="button"
          title={o.title}
          aria-pressed={active === o.id}
          onClick={() => apply(o.id)}
          className={`flex h-9 items-center gap-1.5 rounded-sm px-2.5 ${
            active === o.id ? "bg-[#0A0A0A] text-white" : "hover:bg-black/5"
          }`}
        >
          <span className="flex overflow-hidden rounded-[3px] border border-black/15" aria-hidden>
            {o.swatch.map((c, i) => (
              <span key={i} className="h-3.5" style={{ backgroundColor: c, width: [12, 7, 4][i] }} />
            ))}
          </span>
          {o.label}
        </button>
      ))}
    </div>
  );
}
