import { SectionCorner } from '../ui/SectionCorner';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { METODO, METODO_HEADING } from '../../data/metodo';

// Seção 07 — Método. Três passos: Diagnóstico → Organização → Acompanhamento.
const REVEAL_DELAYS = [0, 130, 260];

export function Metodo() {
  return (
    <section
      id="metodo"
      style={{
        background: '#1C1B1A',
        borderTop: '1px solid rgba(174,131,64,.16)',
        padding: 'clamp(88px, 11vw, 150px) 0',
        scrollMarginTop: 78,
      }}
    >
      <div className="shell relative">
        <SectionCorner label="07 — MÉTODO" />
        <div data-reveal="0" style={{ maxWidth: 720 }}>
          <SectionEyebrow label={METODO_HEADING.eyebrow} />
          <h2
            className="font-serif"
            style={{ margin: '22px 0 0', fontWeight: 300, fontSize: 'clamp(34px, 4.6vw, 64px)', lineHeight: 1.05 }}
          >
            {METODO_HEADING.title}
          </h2>
        </div>

        <div style={{ marginTop: 'clamp(48px, 6vw, 80px)', height: 1, background: 'rgba(174,131,64,.3)' }} />

        <div
          className="grid"
          style={{
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 260px), 1fr))',
            gap: 'clamp(32px, 4vw, 64px)',
            paddingTop: 'clamp(32px, 4vw, 56px)',
          }}
        >
          {METODO.map((passo, index) => (
            <div key={passo.step} data-reveal={REVEAL_DELAYS[index]}>
              <p
                className="m-0 font-mono font-medium text-gold"
                style={{ fontSize: 11, letterSpacing: '0.22em' }}
              >
                {passo.step}
              </p>
              <h3
                className="font-serif"
                style={{ margin: '16px 0 0', fontWeight: 400, fontSize: 'clamp(22px, 2.2vw, 28px)', lineHeight: 1.2 }}
              >
                {passo.title}
              </h3>
              <p style={{ margin: '14px 0 0', fontSize: 14.5, lineHeight: 1.75, color: 'rgba(242,239,233,.62)' }}>
                {passo.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
