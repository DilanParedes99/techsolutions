/*
  Página de producto: AgroNext.
  Público distinto al del inicio (ranchos y agroexportadoras, no negocios
  locales), por eso tiene su propio mensaje, menú y formulario de demostración.
  Los contactos llegan a la misma hoja con Origen = "agronext".
*/
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import AgroTour from "@/components/agronext/AgroTour";
import {
  AgroHero,
  AgroProblems,
  AgroStructure,
  AgroModules,
  AgroRoles,
  AgroRollout,
  AgroRoadmap,
} from "@/components/agronext/AgroSections";
import { agroMeta, agroNav, agroCta, agroFaq, agroLeadForm, agroClosing } from "@/content-agronext";

export const metadata = {
  title: agroMeta.title,
  description: agroMeta.description,
  alternates: { canonical: "/agronext" },
  openGraph: {
    title: agroMeta.title,
    description: agroMeta.description,
    type: "website",
    locale: "es_MX",
    images: [{ url: "/agronext/dashboard.jpg", width: 1024, height: 640 }],
  },
};

export default function AgroNextPage() {
  return (
    <>
      <Header nav={agroNav} cta={agroCta} />
      <main id="contenido">
        <AgroHero />
        <AgroProblems />
        <AgroStructure />
        <AgroModules />
        <AgroTour />
        <AgroRoles />
        <AgroRollout />
        <AgroRoadmap />
        <Faq data={agroFaq} />
        <Contact copy={agroLeadForm} source="agronext" id="demo" />
      </main>
      <Footer closing={agroClosing} nav={agroNav} cta={agroCta} />
    </>
  );
}
