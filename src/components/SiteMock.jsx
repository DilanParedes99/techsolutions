import Icon from "./Icon";

// Maquetas hechas con código (no son capturas): la página de un negocio de
// ejemplo en una ventana de navegador y en un celular.

export function BrowserMock({ ex, className = "" }) {
  return (
    <div
      className={`overflow-hidden rounded-md border border-white/10 bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] ${className}`}
    >
      {/* Barra del navegador */}
      <div className="flex items-center gap-3 border-b border-[#E5E7EB] bg-[#F3F4F6] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
        </div>
        <div className="flex flex-1 items-center gap-1.5 rounded bg-white px-3 py-1 text-[11px] text-[#6B7280]">
          <Icon name="lock" size={11} />
          {ex.domain}
        </div>
      </div>

      {/* Página del negocio */}
      <div className="text-[#111827]">
        <div className="flex items-center justify-between px-6 py-3.5">
          <span className="text-[13px] font-semibold" style={{ color: ex.color }}>
            {ex.name}
          </span>
          <span className="hidden gap-5 text-[11px] text-[#6B7280] sm:flex">
            <span>Servicios</span>
            <span>Horario</span>
            <span>Ubicación</span>
          </span>
        </div>

        <div className="mx-4 flex items-center gap-6 rounded-md px-6 py-7" style={{ backgroundColor: ex.tint }}>
          <div className="flex-1">
            <p className="text-[22px] font-semibold leading-tight tracking-tight" style={{ color: ex.color }}>
              {ex.headline}
            </p>
            <p className="mt-2 max-w-[260px] text-[12px] leading-relaxed text-[#4B5563]">{ex.text}</p>
            <div className="mt-4 flex gap-2">
              <span className="rounded px-3 py-1.5 text-[11px] font-medium text-white" style={{ backgroundColor: ex.color }}>
                {ex.button}
              </span>
              <span className="rounded bg-[#DCF7E6] px-3 py-1.5 text-[11px] font-medium text-[#0F7A3D]">
                WhatsApp
              </span>
            </div>
          </div>
          <div
            className="hidden h-24 w-24 shrink-0 place-items-center rounded-full bg-white sm:grid"
            style={{ color: ex.color }}
          >
            <Icon name={ex.icon} size={44} strokeWidth={1.5} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 px-4 py-4">
          {ex.items.map((it) => (
            <div key={it.title} className="rounded border border-[#E5E7EB] px-3 py-2.5">
              <p className="text-[11px] font-medium">{it.title}</p>
              <p className="mt-0.5 text-[10px] text-[#6B7280]">{it.text}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 border-t border-[#E5E7EB] px-6 py-2.5 text-[10px] text-[#6B7280]">
          <Icon name="clock" size={11} />
          {ex.hours}
        </div>
      </div>
    </div>
  );
}

export function PhoneMock({ ex, className = "" }) {
  return (
    <div className={`w-[200px] rounded-[1.9rem] bg-[#0A0F1A] p-[7px] shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] ${className}`}>
      <div className="h-[400px] overflow-hidden rounded-[1.5rem] bg-white text-[#111827]">
        <div className="flex justify-center pt-2" aria-hidden>
          <span className="h-1.5 w-14 rounded-full bg-[#0A0F1A]" />
        </div>
        <div className="px-4 pt-3 text-[12px] font-semibold" style={{ color: ex.color }}>
          {ex.name}
        </div>
        <div className="mx-3 mt-3 rounded-md px-4 py-5" style={{ backgroundColor: ex.tint }}>
          <div className="mb-3 grid h-11 w-11 place-items-center rounded-full bg-white" style={{ color: ex.color }}>
            <Icon name={ex.icon} size={22} strokeWidth={1.6} />
          </div>
          <p className="text-[16px] font-semibold leading-tight" style={{ color: ex.color }}>
            {ex.headline}
          </p>
          <p className="mt-1.5 text-[10px] leading-relaxed text-[#4B5563]">{ex.text}</p>
        </div>
        <div className="space-y-1.5 px-3 pt-3">
          {ex.items.map((it) => (
            <div key={it.title} className="flex items-center justify-between rounded border border-[#E5E7EB] px-2.5 py-1.5 text-[10px]">
              {it.title}
              <span className="text-[#9CA3AF]">›</span>
            </div>
          ))}
        </div>
        <div className="space-y-1.5 px-3 pt-3">
          <div className="rounded py-2 text-center text-[11px] font-medium text-white" style={{ backgroundColor: ex.color }}>
            {ex.button}
          </div>
          <div className="rounded bg-[#DCF7E6] py-2 text-center text-[11px] font-medium text-[#0F7A3D]">
            Escríbenos por WhatsApp
          </div>
        </div>
      </div>
    </div>
  );
}

// Pantalla de un sistema a la medida (inventario, agenda, panel de ventas):
// menú lateral, indicadores y una tabla. También es una maqueta en código.
const pill = {
  ok: "bg-[#DCFCE7] text-[#166534]",
  wait: "bg-[#FEF3C7] text-[#92400E]",
  no: "bg-[#FEE2E2] text-[#991B1B]",
};

// className lleva el redondeo: "rounded-t-md" cuando va anclada abajo de un
// panel y "rounded-md" cuando flota.
export function AppMock({ app, className = "rounded-t-md" }) {
  return (
    <div className={`overflow-hidden bg-white shadow-[0_40px_80px_-30px_rgba(0,0,0,0.55)] ${className}`}>
      <div className="flex items-center gap-3 border-b border-[#E5E7EB] bg-[#F3F4F6] px-4 py-2.5">
        <div className="flex gap-1.5" aria-hidden>
          <span className="h-2.5 w-2.5 rounded-full bg-[#F87171]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#FBBF24]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#34D399]" />
        </div>
        <div className="flex min-w-0 flex-1 items-center gap-1.5 rounded bg-white px-3 py-1 text-[11px] text-[#6B7280]">
          <Icon name="lock" size={11} />
          <span className="truncate">{app.domain}</span>
        </div>
      </div>

      <div className="grid min-h-[400px] text-[#111827] sm:grid-cols-[160px_minmax(0,1fr)]">
        <div className="hidden flex-col gap-1 bg-[#0F172A] px-3 py-4 text-[#CBD5E1] sm:flex">
          <span className="px-2 pb-3 text-[13px] font-semibold text-white">{app.app}</span>
          {app.nav.map((n, i) => (
            <span
              key={n}
              className="rounded px-2 py-1.5 text-[12px]"
              style={i === 1 ? { backgroundColor: `${app.color}55`, color: "#FFFFFF" } : undefined}
            >
              {n}
            </span>
          ))}
        </div>

        <div className="flex min-w-0 flex-col gap-3.5 px-4 py-4 sm:px-5">
          <div className="flex items-center justify-between gap-3">
            <span className="text-[15px] font-semibold">{app.screen}</span>
            <span className="shrink-0 rounded px-2.5 py-1.5 text-[11px] font-medium text-white" style={{ backgroundColor: app.color }}>
              {app.action}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            {app.kpis.map(([label, value]) => (
              <div key={label} className="rounded border border-[#E5E7EB] px-3 py-2.5">
                <p className="text-[10.5px] leading-tight text-[#6B7280]">{label}</p>
                <p className="mt-1 text-[17px] font-semibold tracking-tight sm:text-[19px]">{value}</p>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded border border-[#E5E7EB] text-[12px]">
            <div className="grid grid-cols-[2fr_1fr_1fr] gap-2 bg-[#F9FAFB] px-3 py-2 text-[11px] text-[#6B7280] sm:grid-cols-[2fr_1.4fr_1fr_1fr]">
              <span>{app.cols[0]}</span>
              <span className="hidden sm:block">{app.cols[1]}</span>
              <span>{app.cols[2]}</span>
              <span>{app.cols[3]}</span>
            </div>
            {app.rows.map(([a, b, c, d, s]) => (
              <div
                key={a}
                className="grid grid-cols-[2fr_1fr_1fr] items-center gap-2 border-t border-[#F0F1F4] px-3 py-2 sm:grid-cols-[2fr_1.4fr_1fr_1fr]"
              >
                <span className="truncate">{a}</span>
                <span className="hidden truncate text-[#4B5563] sm:block">{b}</span>
                <span className="truncate">{c}</span>
                <span className={`justify-self-start whitespace-nowrap rounded-full px-2 py-0.5 text-[10.5px] font-medium ${pill[s]}`}>{d}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
