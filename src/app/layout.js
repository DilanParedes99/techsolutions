import { Geist } from "next/font/google";
import "./globals.css";
import RevealObserver from "@/components/RevealObserver";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  weight: ["400", "500", "600"],
});

const title = "techsolution — Páginas web y software a la medida para negocios";
const description =
  "Empieza con tu página: que te encuentren en Google y te escriban por WhatsApp. Crece con tu propio sistema para pedidos, citas o inventario, hecho a la medida de cómo trabajas. Cotización sin costo.";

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
    <html lang="es-MX" data-type="software" className={geist.variable} suppressHydrationWarning>
      <head>
        {/* Marca que hay JavaScript antes de pintar, para que las entradas al
            hacer scroll no muestren el contenido y luego lo escondan. */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }} />
      </head>
      <body className="font-sans bg-bg text-ink antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-3 focus:text-on-accent"
        >
          Saltar al contenido
        </a>
        {children}
        <RevealObserver />
      </body>
    </html>
  );
}
