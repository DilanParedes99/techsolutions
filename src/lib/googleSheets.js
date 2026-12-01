import { google } from "googleapis";

/**
 * Escribe una fila de lead al final del Google Sheet configurado.
 * Requiere que el Sheet esté compartido (permiso Editor) con el email
 * de la Service Account — ver README para el paso a paso.
 * Columnas: Fecha | Nombre | Correo | Mensaje | Teléfono | Negocio | Origen
 */
export async function appendLeadToSheet({
  name,
  email,
  phone,
  business,
  message,
  source,
  submittedAt,
}) {
  const {
    GOOGLE_SERVICE_ACCOUNT_EMAIL,
    GOOGLE_PRIVATE_KEY,
    GOOGLE_SHEET_ID,
  } = process.env;

  if (!GOOGLE_SERVICE_ACCOUNT_EMAIL || !GOOGLE_PRIVATE_KEY || !GOOGLE_SHEET_ID) {
    throw new Error(
      "Faltan variables de entorno de Google Sheets. Revisa .env.local (ver .env.example)."
    );
  }

  const auth = new google.auth.JWT({
    email: GOOGLE_SERVICE_ACCOUNT_EMAIL,
    // Vercel/env vars suelen escapar los saltos de línea de la clave privada.
    key: GOOGLE_PRIVATE_KEY.replace(/\\n/g, "\n"),
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const sheets = google.sheets({ version: "v4", auth });

  await sheets.spreadsheets.values.append({
    spreadsheetId: GOOGLE_SHEET_ID,
    range: "Leads!A:G",
    // RAW (no USER_ENTERED): evita que un texto como "=HYPERLINK(...)" enviado
    // desde el formulario se interprete como fórmula dentro del Sheet.
    valueInputOption: "RAW",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      // Las columnas nuevas van al final (E, F, G) para no romper hojas que ya
      // tienen las columnas originales Fecha | Nombre | Correo | Mensaje.
      // Origen: "negocios" (inicio) o "agronext" (página de AgroNext).
      values: [[submittedAt, name, email, message, phone, business, source]],
    },
  });
}
