import { SectionCorner } from '../ui/SectionCorner';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { FrentePanel } from './FrentePanel';
import { FRENTES, FRENTES_HEADING } from '../../data/frentes';

// Seção 03 — Frentes de atuação (4 painéis alternados).
export function Frentes() {
  return (
    <section
      id="atuacao"
      style={{ background: '#232120', padding: 'clamp(88px, 11vw, 150px) 0 0', scrollMarginTop: 78 }}
    >
      <div className="shell relative">
        <SectionCorner label="03 — ATUAÇÃO" />
        <div
          data-collapse=""
          data-reveal="0"
          className="grid items-end"
          style={{
            gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
            gap: 'clamp(24px, 4vw, 64px)',
            paddingBottom: 'clamp(48px, 6vw, 88px)',
          }}
        >
          <div>
            <SectionEyebrow label={FRENTES_HEADING.eyebrow} />
            <h2
              className="font-serif"
              style={{
                margin: '22px 0 0',
                fontWeight: 300,
                fontSize: 'clamp(36px, 5vw, 72px)',
                lineHeight: 1.02,
                letterSpacing: '-0.01em',
              }}
            >
              {FRENTES_HEADING.title[0]}
              <br />
              {FRENTES_HEADING.title[1]}
            </h2>
          </div>
          <p
            className="m-0"
            style={{ fontSize: 15, lineHeight: 1.75, color: 'rgba(242,239,233,.6)', maxWidth: '42ch' }}
          >
            {FRENTES_HEADING.intro}
          </p>
        </div>
      </div>

      {FRENTES.map((frente, index) => (
        <FrentePanel key={frente.number} frente={frente} last={index === FRENTES.length - 1} />
      ))}
    </section>
  );
}
