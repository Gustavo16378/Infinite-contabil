import { SectionEyebrow } from '../ui/SectionEyebrow';
import { DEPOIMENTOS, DEPOIMENTOS_HEADING } from '../../data/depoimento';

// Seção 07 — Depoimentos. Fundo creme (#F2EDE4), texto charcoal.
// Grid auto-fit de figures em cartão creme (#FBF8F1) com aspas gigantes.
const REVEAL_DELAYS = ['', '100', '200'];

export function Depoimento() {
  return (
    <section
      id="depoimentos"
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
            label={DEPOIMENTOS_HEADING.eyebrow}
            color="rgba(28,27,26,.55)"
          />
        </div>
        <h2
          data-reveal="80"
          style={{
            marginTop: 24,
            fontFamily: "'Fraunces',Georgia,serif",
            fontWeight: 330,
            fontSize: 'clamp(2.1rem,4.4vw,3.7rem)',
            lineHeight: 1.08,
            letterSpacing: '-.02em',
          }}
        >
          {DEPOIMENTOS_HEADING.title} <em>{DEPOIMENTOS_HEADING.titleAccent}</em>.
        </h2>
        <div
          style={{
            marginTop: 'clamp(44px,6vh,72px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
            gap: 'clamp(20px,2.5vw,36px)',
          }}
        >
          {DEPOIMENTOS.map((d, i) => (
            <figure
              key={d.author}
              data-reveal={REVEAL_DELAYS[i] ?? ''}
              style={{
                margin: 0,
                background: '#FBF8F1',
                boxShadow: '0 34px 74px -38px rgba(28,27,26,.4)',
                padding: 'clamp(32px,3.5vw,46px)',
              }}
            >
              <span
                aria-hidden="true"
                style={{
                  display: 'block',
                  height: 44,
                  fontFamily: "'Fraunces',Georgia,serif",
                  fontSize: 96,
                  lineHeight: 1,
                  color: 'var(--gold-bright)',
                }}
              >
                &ldquo;
              </span>
              <blockquote
                style={{
                  margin: 0,
                  fontFamily: "'Fraunces',Georgia,serif",
                  fontStyle: 'italic',
                  fontWeight: 340,
                  fontSize: 18.5,
                  lineHeight: 1.6,
                  color: 'rgba(28,27,26,.85)',
                }}
              >
                {d.quote}
              </blockquote>
              <figcaption style={{ marginTop: 30 }}>
                <span
                  style={{
                    display: 'block',
                    fontSize: 12,
                    letterSpacing: '.18em',
                    textTransform: 'uppercase',
                  }}
                >
                  {d.author}
                </span>
                <span
                  style={{
                    display: 'block',
                    marginTop: 6,
                    fontSize: 10.5,
                    letterSpacing: '.18em',
                    textTransform: 'uppercase',
                    color: 'rgba(28,27,26,.5)',
                  }}
                >
                  {d.role}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
