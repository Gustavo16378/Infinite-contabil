import { SectionEyebrow } from '../ui/SectionEyebrow';
import { Diamond } from '../ui/Diamond';
import { METODO, METODO_HEADING } from '../../data/metodo';

// Seção 09 — Método. Fundo creme; quatro passos numerados (I–IV) com um
// losango dourado "furando" a borda superior de cada coluna.
const REVEAL_DELAYS = ['', '80', '160', '240'];

export function Metodo() {
  return (
    <section id="metodo" style={{ background: '#F2EDE4', color: '#1C1B1A', scrollMarginTop: 78 }}>
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: 'clamp(84px, 13vh, 150px) clamp(20px, 6vw, 72px)',
        }}
      >
        <div data-reveal="">
          <SectionEyebrow label={METODO_HEADING.eyebrow} color="rgba(28,27,26,.55)" />
        </div>

        <h2
          data-reveal="80"
          className="font-serif"
          style={{
            marginTop: 24,
            fontWeight: 330,
            fontSize: 'clamp(2.1rem, 4.4vw, 3.7rem)',
            lineHeight: 1.08,
            letterSpacing: '-.02em',
            maxWidth: '20ch',
          }}
        >
          Como a Infinite <em>trabalha</em>.
        </h2>

        <div
          className="grid"
          style={{
            marginTop: 'clamp(52px, 7vh, 84px)',
            gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
            columnGap: 44,
            rowGap: 36,
          }}
        >
          {METODO.map((passo, index) => (
            <div
              key={passo.step}
              data-reveal={REVEAL_DELAYS[index]}
              className="relative"
              style={{ borderTop: '1px solid rgba(28,27,26,.22)', padding: '30px 8px 0 0' }}
            >
              <Diamond
                color="var(--gold)"
                size={9}
                style={{ position: 'absolute', top: -5, left: 0, background: '#F2EDE4' }}
              />
              <span
                className="font-serif"
                style={{ fontStyle: 'italic', fontSize: 15, letterSpacing: '.2em', color: 'var(--gold-ink)' }}
              >
                {passo.step}
              </span>
              <h4 className="font-serif" style={{ marginTop: 12, fontWeight: 380, fontSize: 22 }}>
                {passo.title}
              </h4>
              <p style={{ marginTop: 12, fontSize: 14, lineHeight: 1.65, color: 'rgba(28,27,26,.62)' }}>
                {passo.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
