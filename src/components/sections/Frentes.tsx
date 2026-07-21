import { FrentePanel } from './FrentePanel';
import { FRENTES } from '../../data/frentes';

// Seção #atuacao — Frentes de atuação. Sem cabeçalho: os 4 painéis full-bleed
// alternados falam por si (Empresarial → Clínicas → Perícia → Rural).
export function Frentes() {
  return (
    <section id="atuacao" style={{ scrollMarginTop: 78 }}>
      {FRENTES.map((frente) => (
        <FrentePanel key={frente.number} frente={frente} />
      ))}
    </section>
  );
}
