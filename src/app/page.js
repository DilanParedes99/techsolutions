import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Problems from "@/components/Problems";
import Audience from "@/components/Audience";
import Benefits from "@/components/Benefits";
import Plans from "@/components/Plans";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

// Orden pensado como una conversación con el dueño del negocio:
// qué ganas → ¿te pasa esto? → es para ti → qué incluye → cómo crecer
// → qué tan fácil es → dudas → hablemos.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Problems />
        <Audience />
        <Benefits />
        <Plans />
        <Process />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
