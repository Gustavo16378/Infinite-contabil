import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Hero } from '../components/sections/Hero';
import { Marquee } from '../components/sections/Marquee';
import { Frentes } from '../components/sections/Frentes';
import { ParaQuem } from '../components/sections/ParaQuem';
import { Obrigacoes } from '../components/sections/Obrigacoes';
import { Depoimento } from '../components/sections/Depoimento';
import { Contador } from '../components/sections/Contador';
import { Metodo } from '../components/sections/Metodo';
import { Alcance } from '../components/sections/Alcance';
import { Artigos } from '../components/sections/Artigos';
import { Faq } from '../components/sections/FAQ';
import { Localizacao } from '../components/sections/Localizacao';
import { CtaFinal } from '../components/sections/CtaFinal';
import { useReveal } from '../hooks/useReveal';
import { useCounters } from '../hooks/useCounters';
import { useParallax } from '../hooks/useParallax';
import { scrollToAnchor } from '../lib/scroll';

// Home one-page (ordem v2). Os efeitos de scroll rodam DENTRO da página que
// contém os nós data-*. Ao chegar de /artigos/:slug com um `/#secao` no hash,
// o efeito salta até a âncora após a montagem (o React Router não faz sozinho).
export function Home() {
  useReveal();
  useCounters();
  useParallax();

  const { hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = window.setTimeout(() => scrollToAnchor(hash), 60);
    return () => window.clearTimeout(id);
  }, [hash]);

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Frentes />
        <ParaQuem />
        <Obrigacoes />
        <Depoimento />
        <Contador />
        <Metodo />
        <Alcance />
        <Artigos />
        <Faq />
        <Localizacao />
        <CtaFinal />
      </main>
      <Footer />
    </>
  );
}
