import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

const display = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["600", "700", "800"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

const title = "techsolution — Páginas web para negocios que quieren crecer";
const description =
  "Creamos la página web de tu negocio: aparece en Google, se ve bien en el celular y recibe clientes por WhatsApp. Para barberías, pastelerías, restaurantes, talleres y más.";

export const metadata = {
  metadataBase: new URL("https://www.techsolution.example"),
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es" className="scroll-smooth">
      <body
        className={`${display.variable} ${body.variable} font-body bg-bg text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
