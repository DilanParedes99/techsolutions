# techsolution — Landing page

Next.js 15 (App Router) + Tailwind CSS. Captura de leads vía formulario →
Google Sheets, con validación server-side, honeypot y time-trap anti-spam.

## Correr localmente

```bash
npm install
cp .env.example .env.local   # y completa las 3 variables (ver abajo)
npm run dev
```

## Configurar Google Sheets (obligatorio para que el formulario funcione)

1. En [Google Cloud Console](https://console.cloud.google.com/), crea (o usa)
   un proyecto → **APIs & Services → Library** → habilita **Google Sheets API**.
2. **APIs & Services → Credentials → Create Credentials → Service Account**.
   Dale cualquier nombre (ej. `techsolution-leads`).
3. Entra a la Service Account creada → pestaña **Keys** → **Add Key → Create
   new key → JSON**. Descarga el archivo.
4. Del JSON descargado, copia:
   - `client_email` → variable `GOOGLE_SERVICE_ACCOUNT_EMAIL`
   - `private_key` → variable `GOOGLE_PRIVATE_KEY` (tal cual, con los `\n`
     literales incluidos, entre comillas dobles)
5. Crea un Google Sheet nuevo. En la primera hoja, nómbrala **`Leads`** y
   agrega los headers en la fila 1:
   `Fecha | Nombre | Correo | Mensaje | Teléfono | Negocio | Origen` (A1 a G1).
   `Origen` vale `negocios` (formulario del inicio) o `agronext` (formulario
   de demostración en `/agronext`), para filtrar cada tipo de contacto.
6. **Comparte el Sheet** (botón "Compartir") con el `client_email` del paso 4,
   dándole permiso de **Editor**. Sin este paso, la API devuelve 403.
7. El `GOOGLE_SHEET_ID` es el string largo en la URL del Sheet:
   `docs.google.com/spreadsheets/d/ESTE_ES_EL_ID/edit`.

## Decisiones de arquitectura tomadas (y por qué)

- **Next 15.5.20 en vez de 15.0.3 (la del scaffold original):** la 15.0.3
  tiene un CVE crítico de DoS vía Server Actions, más ~25 advisories
  encadenados. No negociable.
- **React 19 estable (`^19.0.0`) en vez de la RC pineada del scaffold:** esa
  RC específica (build de nov. 2024) ni siquiera es instalable junto al Next
  parchado — sus peerDependencies no la incluyen. React 19 lleva estable
  desde hace más de un año.
- **Contenido separado en `src/content.js`:** decidiste que solo tú (dev)
  vas a editar copy, así que no se justifica un CMS. Pero JSX inline sí se
  evitó — cambiar texto no debería requerir tocar componentes.
- **Google Sheets vía Service Account (`googleapis`) en vez de Apps Script
  webhook:** más código de setup inicial, pero más robusto y testeable; Apps
  Script tiene cuotas de ejecución más restrictivas y es más frágil para
  debugging.
- **Rate limiting es best-effort, no una solución real:** está documentado
  explícitamente en `src/lib/rateLimit.js` — en serverless, la memoria no
  persiste entre invocaciones. Si el spam se vuelve un problema medible, la
  siguiente pieza a agregar es Upstash Redis, no antes (evitar
  sobreingeniería sobre un problema que no se ha confirmado).

## Pendiente de tu parte (no resuelto en este build)

- **Dominio real:** `metadataBase` en `src/app/layout.js` apunta a
  `https://www.techsolution.example` — es un placeholder, cámbialo por tu
  dominio real antes de producción (afecta las Open Graph tags).
- **Ads pagados:** dijiste "aún no lo sé". El evento de conversión del
  formulario está listo para instrumentarse (`handleSubmit` en
  `LeadForm.jsx`), pero no hay ninguna capa de analytics conectada todavía.
  Si confirmas Google/Meta Ads, hay que resolver consent management (banner
  de cookies) antes de agregar sus pixels — no antes.
- **Vulnerabilidad moderada de PostCSS sin resolver:** es transitiva de
  Next.js (build-time, no procesa CSS de usuarios en runtime). Evalúa si tu
  política de seguridad la acepta o si prefieres forzar el fix (implicaría
  downgrade de Next, no recomendado).
