import { Link } from 'react-router-dom';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { ARTIGOS, ARTIGOS_HEADING } from '../../data/artigos';

// Seção 10 — Artigos. Grade de cards (imagem duotone quente + categoria, título
// e data) que levam à página do artigo. Fundo creme.
const REVEAL_DELAYS = ['', '100', '200'];

export function Artigos() {
  return (
    <section
      id="artigos"
      style={{ background: '#F2EDE4', color: '#1C1B1A', scrollMarginTop: 78 }}
    >
      <div
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: 'clamp(84px,13vh,150px) clamp(20px,6vw,72px)',
        }}
      >
        <div
          data-reveal=""
          style={{
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <div>
            <SectionEyebrow
              label={ARTIGOS_HEADING.eyebrow}
              color="rgba(28,27,26,.55)"
            />
            <h2
              className="font-serif"
              style={{
                marginTop: 24,
                fontWeight: 330,
                fontSize: 'clamp(2.1rem,4.4vw,3.7rem)',
                lineHeight: 1.08,
                letterSpacing: '-.02em',
              }}
            >
              {ARTIGOS_HEADING.title} <em>{ARTIGOS_HEADING.titleAccent}</em>.
            </h2>
          </div>
        </div>

        <div
          style={{
            marginTop: 'clamp(44px,6vh,72px)',
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
            gap: 'clamp(28px,3vw,44px)',
          }}
        >
          {ARTIGOS.map((a, index) => (
            <Link
              key={a.slug}
              to={'/artigos/' + a.slug}
              className="group"
              data-reveal={REVEAL_DELAYS[index] ?? ''}
              style={{ display: 'block', color: 'inherit' }}
            >
              <div
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  aspectRatio: '3/2',
                }}
              >
                <img
                  src={a.imagem}
                  alt={a.imagemAlt}
                  loading="lazy"
                  decoding="async"
                  className="frente-img group-hover:scale-105"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    objectPosition: a.imagemPosition,
                    filter: 'sepia(.24) saturate(.92) brightness(.95) contrast(.98)',
                  }}
                />
                <div
                  aria-hidden="true"
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'rgba(28,27,26,.18)',
                    pointerEvents: 'none',
                  }}
                />
              </div>
              <p
                className="font-sans uppercase"
                style={{
                  marginTop: 20,
                  fontSize: 11,
                  letterSpacing: '.24em',
                  color: 'var(--caramel-ink)',
                }}
              >
                {a.categoria}
              </p>
              <h4
                className="font-serif"
                style={{
                  marginTop: 10,
                  fontWeight: 380,
                  fontSize: 22,
                  lineHeight: 1.25,
                  letterSpacing: '-.01em',
                  maxWidth: '24ch',
                }}
              >
                {a.titulo}
              </h4>
              <p
                className="font-sans uppercase"
                style={{
                  marginTop: 12,
                  fontSize: 11,
                  letterSpacing: '.2em',
                  color: 'rgba(28,27,26,.45)',
                }}
              >
                {a.data}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
