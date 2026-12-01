import { NextResponse } from "next/server";
import { appendLeadToSheet } from "@/lib/googleSheets";
import { checkRateLimit } from "@/lib/rateLimit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_ELAPSED_MS = 1500; // un humano no llena un formulario en menos de esto
const MAX_LEN = 2000;
// De qué página llegó el contacto. Lista cerrada: nunca se escribe en la hoja
// un valor arbitrario enviado por el cliente.
const SOURCES = new Set(["negocios", "agronext"]);

function clean(value) {
  return typeof value === "string" ? value.trim().slice(0, MAX_LEN) : "";
}

export async function POST(request) {
  // Rate limit best-effort por IP (ver limitación documentada en lib/rateLimit.js)
  const ip = request.headers.get("x-forwarded-for") ?? "unknown";
  const { allowed } = checkRateLimit(ip);
  if (!allowed) {
    return NextResponse.json(
      { error: "Demasiadas solicitudes. Intenta de nuevo en un momento." },
      { status: 429 }
    );
  }

  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "JSON inválido." }, { status: 400 });
  }

  const { company, elapsedMs } = body ?? {};
  const name = clean(body?.name);
  const email = clean(body?.email);
  const phone = clean(body?.phone);
  const business = clean(body?.business);
  const message = clean(body?.message);
  const source = SOURCES.has(body?.source) ? body.source : "negocios";

  // Honeypot: si el campo oculto viene lleno, es un bot. Respondemos 200
  // igualmente para no darle al bot una señal de que fue detectado.
  if (company) {
    return NextResponse.json({ ok: true });
  }

  // Time-trap: envío demasiado rápido para ser humano.
  if (typeof elapsedMs === "number" && elapsedMs < MIN_ELAPSED_MS) {
    return NextResponse.json({ ok: true });
  }

  // Validación server-side real — nunca confiar en la del cliente.
  // Basta con un medio de contacto: muchos dueños de negocio prefieren WhatsApp.
  const phoneDigits = phone.replace(/\D/g, "");
  const emailOk = email === "" || EMAIL_RE.test(email);
  const phoneOk = phone === "" || phoneDigits.length >= 8;
  const hasContact = email !== "" || phone !== "";

  if (name.length < 2 || !emailOk || !phoneOk || !hasContact) {
    return NextResponse.json(
      { error: "Datos inválidos. Revisa los campos e intenta de nuevo." },
      { status: 422 }
    );
  }

  try {
    await appendLeadToSheet({
      name,
      email,
      phone,
      business,
      message,
      source,
      submittedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error("Error al escribir lead en Google Sheets:", err);
    return NextResponse.json(
      { error: "No se pudo procesar la solicitud. Intenta de nuevo." },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
