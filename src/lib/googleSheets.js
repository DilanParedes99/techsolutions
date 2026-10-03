import { google } from "googleapis";

/**
 * Escribe una fila de lead al final del Google Sheet configurado.
 * Requiere que el Sheet esté compartido (permiso Editor) con el email
 * de la Service Account — ver README para el paso a paso.
 */
export async function appendLeadToSheet({ name, email, message, submittedAt }) {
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
    range: "Leads!A:D",
    valueInputOption: "USER_ENTERED",
    insertDataOption: "INSERT_ROWS",
    requestBody: {
      values: [[submittedAt, name, email, message]],
    },
  });
}
