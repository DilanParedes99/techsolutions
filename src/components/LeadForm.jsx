"use client";

import { useState, useRef } from "react";
import { leadForm } from "@/content";

const inputClass =
  "w-full rounded-xl bg-bg border border-border px-4 py-3 text-ink placeholder:text-muted/70 focus:border-accent focus:bg-surface outline-none transition-colors";

export default function LeadForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error | missing-contact
  const loadedAt = useRef(Date.now());
  const f = leadForm.fields;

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
      <div className="rounded-2xl border border-success/30 bg-success/10 p-8 text-center">
        <div className="text-4xl" aria-hidden>🎉</div>
        <p className="mt-3 font-semibold text-success">{leadForm.successMessage}</p>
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
        <label htmlFor="name" className="block text-sm font-semibold text-ink mb-1.5">
          {f.name}
        </label>
        <input id="name" name="name" type="text" required minLength={2} autoComplete="name" className={inputClass} />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="phone" className="block text-sm font-semibold text-ink mb-1.5">
            {f.phone}
          </label>
          <input id="phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="block text-sm font-semibold text-ink mb-1.5">
            {f.email}
          </label>
          <input id="email" name="email" type="email" autoComplete="email" className={inputClass} />
        </div>
      </div>
      <p className={`text-sm -mt-2 ${status === "missing-contact" ? "text-danger font-semibold" : "text-muted"}`}>
        {f.contactHint}
      </p>

      <div>
        <label htmlFor="business" className="block text-sm font-semibold text-ink mb-1.5">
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
        <label htmlFor="message" className="block text-sm font-semibold text-ink mb-1.5">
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

      {status === "error" && <p className="text-sm text-danger">{leadForm.errorMessage}</p>}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="btn-primary w-full text-lg disabled:opacity-60"
      >
        {status === "submitting" ? leadForm.submittingLabel : leadForm.submitLabel}
      </button>
    </form>
  );
}
