import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["400", "500", "600"],
});

const title = "techsolution — Páginas web para negocios locales";
const description =
  "Hacemos la página web de tu barbería, panadería, taller o restaurante: aparece en Google, se ve bien en el celular y tus clientes te escriben por WhatsApp. Cotización sin costo.";

export const metadata = {
  metadataBase: new URL("https://www.techsolution.example"),
  title,
  description,
  other: {
    "page-type": "software",
    "site-kind": "software",
  },
  openGraph: {
    title,
    description,
    type: "website",
    locale: "es_MX",
  },
};

export const viewport = {
  themeColor: "#0B1B33",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es-MX" data-type="software" className={geist.variable}>
      <body className="font-sans bg-bg text-ink antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-3 focus:text-on-accent"
        >
          Saltar al contenido
        </a>
        {children}
      </body>
    </html>
  );
}
