import { useState } from 'react';
import { Diamond } from '../ui/Diamond';
import type { Frente } from '../../data/frentes';

interface FrentePanelProps {
  frente: Frente;
}

// Um painel de frente de atuação: full-bleed, imagem (parallax + duotone quente)
// de um lado, texto editorial do outro. Alterna lados via row-reverse.
export function FrentePanel({ frente }: FrentePanelProps) {
  const imageRight = frente.imageSide === 'right';
  const [ctaHover, setCtaHover] = useState(false);

  return (
    <article
      data-stack=""
      style={{
        display: 'flex',
        flexDirection: imageRight ? 'row-reverse' : 'row',
        minHeight: '72vh',
        background: imageRight ? '#232120' : '#1C1B1A',
      }}
    >
      <div
        style={{
          position: 'relative',
          overflow: 'hidden',
          flex: '1 1 52%',
          minHeight: 'clamp(300px, 46vh, 520px)',
        }}
      >
        <img
          data-parallax=""
          className="frente-img"
          src={frente.image}
          alt={frente.imageAlt}
          loading="lazy"
          decoding="async"
          style={{
            position: 'absolute',
            left: 0,
            top: '-9%',
            width: '100%',
            height: '118%',
            willChange: 'transform',
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(210deg, rgba(201,151,83,.13), transparent 42%), rgba(28,27,26,.5)',
          }}
        />
      </div>

      <div
        style={{
          flex: '1 1 48%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 'clamp(52px, 7vw, 110px) clamp(24px, 5vw, 90px)',
        }}
      >
        <div data-reveal="" style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <span style={{ width: 44, height: 1, background: 'var(--gold)' }} />
          <span
            className="font-serif"
            style={{
              fontStyle: 'italic',
              fontSize: 17,
              letterSpacing: '.24em',
              color: 'var(--gold-bright)',
            }}
          >
            {frente.number}
          </span>
        </div>

        <h3
          data-reveal="80"
          className="font-serif"
          style={{
            margin: '22px 0 0',
            fontWeight: 340,
            fontSize: 'clamp(1.9rem, 3.4vw, 3.1rem)',
            lineHeight: 1.12,
            letterSpacing: '-.015em',
          }}
        >
          {frente.title} <em>{frente.titleEm}</em>
        </h3>

        <p
          data-reveal="150"
          style={{
            margin: '22px 0 0',
            fontSize: 15.5,
            lineHeight: 1.75,
            color: 'rgba(242,239,233,.68)',
            maxWidth: '50ch',
          }}
        >
          {frente.description}
        </p>

        <div
          data-reveal="190"
          style={{ margin: '28px 0 0', display: 'flex', flexDirection: 'column', gap: 14 }}
        >
          {frente.entregas.map((entrega) => (
            <span key={entrega} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <Diamond size={6} color="var(--gold)" filled />
              <span style={{ fontSize: 13.5, color: 'rgba(242,239,233,.85)' }}>{entrega}</span>
            </span>
          ))}
        </div>

        <a
          data-reveal="220"
          href={frente.cta.href}
          target="_blank"
          rel="noopener"
          onMouseEnter={() => setCtaHover(true)}
          onMouseLeave={() => setCtaHover(false)}
          onFocus={() => setCtaHover(true)}
          onBlur={() => setCtaHover(false)}
          style={{
            margin: '34px 0 0',
            alignSelf: 'flex-start',
            fontSize: 11.5,
            letterSpacing: '.2em',
            textTransform: 'uppercase',
            color: 'var(--gold-bright)',
            paddingBottom: 7,
            borderBottom: `1px solid ${
              ctaHover ? 'var(--gold-bright)' : 'color-mix(in srgb, var(--gold) 30%, transparent)'
            }`,
            transition: 'border-color .25s ease',
          }}
        >
          {frente.cta.label}
        </a>
      </div>
    </article>
  );
}
