/**
 * Rate limiter en memoria, best-effort.
 *
 * LIMITACIÓN REAL, no cosmética: en un entorno serverless (Vercel, Lambda),
 * cada invocación puede correr en una instancia de proceso distinta y esta
 * memoria NO se comparte entre ellas. Esto significa que un atacante
 * distribuido (o incluso solicitudes concurrentes normales) puede evadir
 * este límite fácilmente. Es una primera línea de defensa barata para un
 * volumen bajo de tráfico, NO una solución de rate-limiting real.
 *
 * Si el spam se vuelve un problema medible en producción, la solución
 * correcta es un store compartido (Upstash Redis + @upstash/ratelimit, o
 * Vercel KV) que sí persiste entre invocaciones. No lo implementé de
 * entrada para no introducir una dependencia de infraestructura externa
 * (y su costo) antes de confirmar que el problema existe.
 */
const hits = new Map();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;

export function checkRateLimit(key) {
  const now = Date.now();
  const record = hits.get(key);

  if (!record || now - record.windowStart > WINDOW_MS) {
    hits.set(key, { windowStart: now, count: 1 });
    return { allowed: true };
  }

  record.count += 1;
  if (record.count > MAX_REQUESTS) {
    return { allowed: false };
  }
  return { allowed: true };
}
