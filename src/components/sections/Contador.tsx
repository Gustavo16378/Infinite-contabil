import { SectionEyebrow } from '../ui/SectionEyebrow';
import { CONTADOR } from '../../data/contador';

// Seção 08 — O contador. Retrato duotone à esquerda; nome, credencial, bio,
// grade de indicadores (contadores animados) e citação à direita.
export function Contador() {
  return (
    <section
      id="contador"
      data-stack=""
      style={{ background: '#232120', display: 'flex', alignItems: 'stretch', scrollMarginTop: 78 }}
    >
      <div
        className="relative overflow-hidden"
        style={{ flex: '0 0 44%', minHeight: 'clamp(380px, 60vh, 640px)' }}
      >
        <img
          src={CONTADOR.image}
          alt={CONTADOR.imageAlt}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 h-full w-full"
          style={{
            objectFit: 'cover',
            objectPosition: 'center 15%',
            filter: 'grayscale(1) sepia(.32) brightness(.92) contrast(1.05)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(160deg, color-mix(in srgb, var(--gold-bright) 38%, transparent), transparent 62%)',
            mixBlendMode: 'soft-light',
          }}
        />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: 'rgba(28,27,26,.2)' }} />
      </div>

      <div
        className="flex flex-col justify-center"
        style={{ flex: '1 1 56%', padding: 'clamp(64px, 9vh, 120px) clamp(24px, 5.5vw, 100px)' }}
      >
        <div data-reveal="">
          <SectionEyebrow label={CONTADOR.eyebrow} color="rgba(242,239,233,.6)" />
        </div>

        <h2
          data-reveal="80"
          className="font-serif"
          style={{
            marginTop: 24,
            fontWeight: 330,
            fontSize: 'clamp(2.4rem, 5vw, 4.2rem)',
            lineHeight: 1.04,
            letterSpacing: '-.02em',
          }}
        >
          Euripedes <em>Jr</em>
        </h2>

        <p
          data-reveal="140"
          className="font-sans uppercase"
          style={{
            marginTop: 16,
            fontSize: 12,
            letterSpacing: '.26em',
            color: 'var(--gold-bright)',
          }}
        >
          {CONTADOR.role}
        </p>

        {CONTADOR.paragraphs.map((text, index) => (
          <p
            key={index}
            data-reveal="200"
            style={{ marginTop: 28, fontSize: 15.5, lineHeight: 1.8, color: 'rgba(242,239,233,.7)', maxWidth: '54ch' }}
          >
            {text}
          </p>
        ))}

        <div
          data-reveal="230"
          className="grid"
          style={{
            marginTop: 42,
            gridTemplateColumns: 'repeat(2, minmax(140px, 1fr))',
            gap: '26px 36px',
            maxWidth: 480,
          }}
        >
          {CONTADOR.stats.map((stat) => (
            <div key={stat.label}>
              <span className="flex items-baseline">
                <span
                  data-count={stat.value}
                  className="font-serif"
                  style={{
                    fontWeight: 330,
                    fontSize: 'clamp(1.9rem, 2.7vw, 2.5rem)',
                    lineHeight: 1,
                    color: 'var(--gold-bright)',
                  }}
                >
                  {stat.value}
                </span>
                {stat.suffix && (
                  <span
                    className="font-serif"
                    style={{ fontWeight: 300, color: 'var(--gold-bright)', fontSize: '.95em', marginLeft: 2 }}
                  >
                    {stat.suffix}
                  </span>
                )}
              </span>
              <span
                className="block font-sans uppercase"
                style={{ marginTop: 7, fontSize: 10.5, letterSpacing: '.2em', color: 'rgba(242,239,233,.55)' }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </div>

        <div data-reveal="260" style={{ marginTop: 42 }}>
          <span className="block" style={{ width: 44, height: 1, background: 'var(--gold)' }} />
          <p
            className="font-serif"
            style={{
              marginTop: 20,
              fontStyle: 'italic',
              fontWeight: 340,
              fontSize: 'clamp(1.2rem, 2vw, 1.5rem)',
              lineHeight: 1.45,
              color: 'rgba(242,239,233,.92)',
              maxWidth: '30ch',
            }}
          >
            {'“'}
            {CONTADOR.quote}
            {'”'}
          </p>
        </div>
      </div>
    </section>
  );
}
