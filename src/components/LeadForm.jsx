"use client";

import { useState, useRef } from "react";
import { leadForm } from "@/content";

const inputClass =
  "w-full rounded-sm bg-bg border border-line px-4 py-3 text-ink placeholder:text-muted/70 focus:border-ink outline-none transition-colors";

export default function LeadForm({ copy = leadForm, source = "negocios" }) {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error | missing-contact
  const loadedAt = useRef(Date.now());
  const f = copy.fields;

  async function handleSubmit(e) {
    e.preventDefault();
    const form = e.currentTarget;

    // Validación nativa del navegador (nombre requerido, formato de correo).
    if (!form.reportValidity()) return;

    // Basta con un medio de contacto: teléfono o correo.
    if (!form.phone.value.trim() && !form.email.value.trim()) {
      setStatus("missing-contact");
      form.phone.focus();
      return;
    }

    setStatus("submitting");

    const data = {
      name: form.name.value,
      phone: form.phone.value,
      email: form.email.value,
      business: form.business.value,
      message: form.message.value,
      source,
      // honeypot: los bots suelen rellenar todos los campos, incluido este,
      // que un usuario real nunca ve (está oculto visualmente, no con display:none
      // para evitar heurísticas simples de bots que ignoran display:none).
      company: form.company.value,
      // time-trap: un envío en menos de 1.5s casi con certeza es un bot.
      elapsedMs: Date.now() - loadedAt.current,
    };

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      if (!res.ok) throw new Error("request failed");
      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div role="status" className="success-in flex flex-col items-center gap-4 rounded-md bg-bg p-8 text-center">
        <span className="grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-accent-deep" aria-hidden>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path className="check-draw" d="M5 12.5l4.5 4.5L19 7.5" />
          </svg>
        </span>
        <p className="font-medium text-success">{copy.successMessage}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      {/* Honeypot: oculto visualmente vía posición absoluta fuera de pantalla, no display:none */}
      <div
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
        aria-hidden="true"
      >
        <label htmlFor="company">No llenar este campo</label>
        <input type="text" id="company" name="company" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <label htmlFor="name" className="block text-[15px] font-medium text-ink mb-1.5">
          {f.name}
        </label>
        <input id="name" name="name" type="text" required minLength={2} autoComplete="name" className={inputClass} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-[15px] font-medium text-ink mb-1.5">
            {f.phone}
          </label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="block text-[15px] font-medium text-ink mb-1.5">
            {f.email}
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={inputClass} />
        </div>
      </div>
      <p className={`text-sm -mt-2 ${status === "missing-contact" ? "text-danger font-semibold" : "text-muted"}`}>
        {f.contactHint}
      </p>

      <div>
        <label htmlFor="business" className="block text-[15px] font-medium text-ink mb-1.5">
          {f.business}
        </label>
        <input
          id="business"
          name="business"
          type="text"
          placeholder={f.businessPlaceholder}
          className={inputClass}
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-[15px] font-medium text-ink mb-1.5">
          {f.message} <span className="font-normal text-muted">(opcional)</span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={3}
          placeholder={f.messagePlaceholder}
          className={`${inputClass} resize-none`}
        />
      </div>

      {status === "error" && <p className="text-sm text-danger">{copy.errorMessage}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full disabled:opacity-60"
      >
        {status === "submitting" ? copy.submittingLabel : copy.submitLabel}
      </button>
    </form>
  );
}
