/*
  Plan (Taste Skill, tipo "software": agencia que vende páginas web)
  Paleta 60-30-10: 60 % #F6F8FB · 30 % azul marino #0B1B33 · 10 % turquesa #0EA5A4.
  Lo que se muestra: las páginas que hacemos (maquetas en código de negocios de
  ejemplo en computadora y celular), íconos de línea y una banda oscura.
  Secciones: hero · ejemplos por giro · por qué (banda oscura) · qué incluye ·
  paquetes · proceso · preguntas · cotización · cierre.
*/
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import Problems from "@/components/Problems";
import Benefits from "@/components/Benefits";
import Plans from "@/components/Plans";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import PaletteSwitcher from "@/components/PaletteSwitcher";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenido">
        <Hero />
        <Showcase />
        <Problems />
        <Benefits />
        <Plans />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
      <PaletteSwitcher />
    </>
  );
}
