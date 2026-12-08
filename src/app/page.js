/*
  Plan (Taste Skill, tipo "software": agencia que vende páginas web)
  Paleta 60-30-10: 60 % gris azulado #F6F8FB · 30 % azul marino #0B1B33 · 10 % turquesa #0EA5A4.
  Lo que se muestra: las páginas que hacemos (maquetas en código de negocios de
  ejemplo en computadora y celular), íconos de línea y una banda oscura.
  Secciones: hero · ejemplos por giro · proyectos reales · por qué (banda
  oscura) · qué incluye · paquetes · proceso · AgroNext (banda oscura, lleva a
  /agronext) · preguntas · cotización · cierre.
*/
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import Projects from "@/components/Projects";
import Problems from "@/components/Problems";
import Benefits from "@/components/Benefits";
import Plans from "@/components/Plans";
import Process from "@/components/Process";
import ProductTeaser from "@/components/ProductTeaser";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Showcase />
        <Projects />
        <Problems />
        <Benefits />
        <Plans />
        <Process />
        <ProductTeaser />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
