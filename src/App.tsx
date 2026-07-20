import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Numeros } from './components/sections/Numeros';
import { Marquee } from './components/sections/Marquee';
import { Frentes } from './components/sections/Frentes';
import { ParaQuem } from './components/sections/ParaQuem';
import { Depoimento } from './components/sections/Depoimento';
import { Contador } from './components/sections/Contador';
import { Metodo } from './components/sections/Metodo';
import { Faq } from './components/sections/FAQ';
import { Localizacao } from './components/sections/Localizacao';
import { CtaFinal } from './components/sections/CtaFinal';
import { useReveal } from './hooks/useReveal';
import { useCounters } from './hooks/useCounters';
import { useParallax } from './hooks/useParallax';

// Site one-page da Infinite Contábil. Efeitos de scroll (reveal, contadores,
// parallax) são registrados uma vez, no topo da árvore, e varrem o DOM via
// atributos data-* — respeitando prefers-reduced-motion.
export default function App() {
  useReveal();
  useCounters();
  useParallax();

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Numeros />
        <Marquee />
        <Frentes />
        <ParaQuem />
        <Depoimento />
        <Contador />
        <Metodo />
        <Faq />
        <Localizacao />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
