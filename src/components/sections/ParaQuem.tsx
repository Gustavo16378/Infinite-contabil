import { SectionEyebrow } from '../ui/SectionEyebrow';
import { SEGMENTOS, PARA_QUEM_HEADING } from '../../data/segmentos';

// Seção 05 — Para quem. Grid de segmentos que confiam os números à Infinite.
export function ParaQuem() {
  return (
    <section
      id="para-quem"
      style={{ background: '#F2EDE4', color: '#1C1B1A', scrollMarginTop: 78 }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: 'clamp(84px,13vh,150px) clamp(20px,6vw,72px)',
        }}
      >
        <div data-reveal="">
          <SectionEyebrow
            label={PARA_QUEM_HEADING.eyebrow}
            color="rgba(28,27,26,.55)"
          />
        </div>
        <h2
          data-reveal="80"
          className="font-serif"
          style={{
            marginTop: 24,
            fontWeight: 330,
            fontSize: 'clamp(2.1rem,4.4vw,3.7rem)',
            lineHeight: 1.08,
            letterSpacing: '-.02em',
            maxWidth: '20ch',
          }}
        >
          Quem confia os números <em>à Infinite</em>.
        </h2>

        <div
          style={{
            marginTop: 'clamp(44px,6vh,72px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
            columnGap: 56,
            rowGap: 0,
          }}
        >
          {SEGMENTOS.map((segmento, index) => (
            <div
              key={segmento.title}
              data-reveal={String((index % 3) * 60)}
              style={{ borderTop: '1px solid rgba(28,27,26,.2)', padding: '26px 0 38px' }}
            >
              <span
                className="font-serif"
                style={{ fontStyle: 'italic', fontSize: 14, color: 'var(--gold-ink)' }}
              >
                {String(index + 1).padStart(2, '0')}
              </span>
              <h4
                className="font-serif"
                style={{
                  marginTop: 12,
                  fontWeight: 380,
                  fontSize: 23,
                  letterSpacing: '-.01em',
                }}
              >
                {segmento.title}
              </h4>
              <p
                style={{
                  marginTop: 10,
                  fontSize: 14,
                  lineHeight: 1.6,
                  color: 'rgba(28,27,26,.62)',
                }}
              >
                {segmento.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
