import { SectionCorner } from '../ui/SectionCorner';
import { DEPOIMENTO } from '../../data/depoimento';

// Seção 06 — Depoimento. Citação grande em serifada itálica (ilustrativa).
export function Depoimento() {
  return (
    <section
      id="depoimento"
      className="relative overflow-hidden"
      style={{ background: '#232120', padding: 'clamp(100px, 13vw, 180px) 0' }}
    >
      <img
        src={DEPOIMENTO.backgroundImage}
        alt=""
        loading="lazy"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ filter: 'grayscale(70%) brightness(.65)' }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(30,29,27,.94)' }} />

      <div
        className="relative mx-auto text-center"
        style={{ maxWidth: 980, padding: '0 clamp(20px, 4vw, 48px)' }}
      >
        <SectionCorner label="06 — DEPOIMENTO" top={-40} />
        <div data-reveal="0">
          <span
            aria-hidden="true"
            className="block font-serif"
            style={{ fontWeight: 300, fontSize: 'clamp(110px, 14vw, 180px)', lineHeight: 0.55, color: 'rgba(174,131,64,.35)', userSelect: 'none' }}
          >
            {'“'}
          </span>
          <p
            className="font-serif"
            style={{
              margin: '8px 0 0',
              fontStyle: 'italic',
              fontWeight: 300,
              fontSize: 'clamp(24px, 3.2vw, 42px)',
              lineHeight: 1.35,
              textWrap: 'pretty',
            }}
          >
            {DEPOIMENTO.quote}
          </p>
          <div style={{ margin: '36px auto 0', width: 56, height: 1, background: 'rgba(174,131,64,.6)' }} />
          <p
            className="font-mono uppercase"
            style={{ margin: '22px 0 0', fontSize: 11, letterSpacing: '.26em', color: 'rgba(242,239,233,.6)' }}
          >
            {DEPOIMENTO.author}
          </p>
          <p
            className="font-mono"
            style={{ margin: '10px 0 0', fontSize: 9.5, letterSpacing: '.18em', color: 'rgba(242,239,233,.3)' }}
          >
            {DEPOIMENTO.disclaimer}
          </p>
        </div>
      </div>
    </section>
  );
}
