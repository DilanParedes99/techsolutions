import { Space_Grotesk, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const display = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["500", "600", "700"],
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  weight: ["400", "500", "600"],
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  weight: ["400", "500"],
});

export const metadata = {
  metadataBase: new URL("https://www.techsolution.example"),
  title: "techsolution — Desarrollo de software a la medida",
  description:
    "Consultoría y desarrollo full-stack. Aplicaciones web, APIs y modernización de sistemas legacy con un equipo senior.",
  openGraph: {
    title: "techsolution — Desarrollo de software a la medida",
    description:
      "Consultoría y desarrollo full-stack. Aplicaciones web, APIs y modernización de sistemas legacy con un equipo senior.",
    type: "website",
    locale: "es_MX",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body
        className={`${display.variable} ${body.variable} ${mono.variable} font-body bg-bg text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
