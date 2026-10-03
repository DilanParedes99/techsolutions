"use client";

import { useState, useRef } from "react";
import { leadForm } from "@/content";

export default function LeadForm() {
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const loadedAt = useRef(Date.now());

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("submitting");

    const form = e.currentTarget;
    const data = {
      name: form.name.value,
      email: form.email.value,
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
      <div className="rounded-lg border border-add/30 bg-add/10 p-6 text-center">
        <p className="font-mono text-add">✓ {leadForm.successMessage}</p>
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
        <input
          type="text"
          id="company"
          name="company"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      <div>
        <label htmlFor="name" className="block text-sm text-muted mb-1.5 font-mono">
          {leadForm.fields.name}
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          className="w-full rounded-md bg-surface border border-border px-4 py-2.5 text-ink placeholder:text-muted/60 focus:border-accent outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="email" className="block text-sm text-muted mb-1.5 font-mono">
          {leadForm.fields.email}
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full rounded-md bg-surface border border-border px-4 py-2.5 text-ink placeholder:text-muted/60 focus:border-accent outline-none transition-colors"
        />
      </div>

      <div>
        <label htmlFor="message" className="block text-sm text-muted mb-1.5 font-mono">
          {leadForm.fields.message}
        </label>
        <textarea
          id="message"
          name="message"
          rows={4}
          required
          className="w-full rounded-md bg-surface border border-border px-4 py-2.5 text-ink placeholder:text-muted/60 focus:border-accent outline-none transition-colors resize-none"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-remove">{leadForm.errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full rounded-md bg-accent hover:bg-accent-hover disabled:opacity-60 transition-colors text-white font-medium py-3"
      >
        {status === "submitting" ? leadForm.submittingLabel : leadForm.submitLabel}
      </button>
    </form>
  );
}
