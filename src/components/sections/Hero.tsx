import { GoldButton } from '../ui/GoldButton';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { HERO, HERO_IMAGE } from '../../data/hero';
import { WHATSAPP_URL } from '../../data/contato';

// Seção 01 — Hero fullscreen: imagem de fundo com overlay em 3 camadas,
// headline editorial, CTA WhatsApp, indicador de scroll e barra de credenciais.
export function Hero() {
  return (
    <section
      id="inicio"
      className="relative flex flex-col justify-end overflow-hidden"
      style={{ minHeight: '100svh', background: '#1C1B1A', scrollMarginTop: 78 }}
    >
      <img
        src={HERO_IMAGE}
        alt={HERO.imageAlt}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ filter: 'saturate(.92) brightness(.92) contrast(1.05)' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(1000px 640px at 94% 0%,rgba(201,151,83,.16),transparent 60%),linear-gradient(90deg,rgba(28,27,26,.75) 0%,rgba(28,27,26,.58) 50%,rgba(28,27,26,.45) 100%),linear-gradient(180deg,transparent 58%,rgba(28,27,26,.92) 100%)',
        }}
      />
      <svg
        viewBox="0 0 210 120"
        fill="none"
        aria-hidden="true"
        data-hide-m=""
        className="absolute"
        style={{ right: '-14%', bottom: '-6%', width: 'min(720px, 72vw)', opacity: 0.07 }}
      >
        <path d="M55 8 L107 60 L55 112 L3 60 Z" stroke="var(--gold)" strokeWidth="1" />
        <path d="M155 8 L207 60 L155 112 L103 60 Z" stroke="var(--gold)" strokeWidth="1" />
      </svg>

      <div
        className="relative mx-auto w-full"
        style={{
          padding: '140px clamp(20px, 6vw, 72px) clamp(56px, 9vh, 96px)',
          maxWidth: 1280,
          boxSizing: 'border-box',
        }}
      >
        <div data-reveal="" style={{ marginBottom: 30 }}>
          <SectionEyebrow label={HERO.eyebrow} color="rgba(242,239,233,.65)" />
        </div>
        <h1
          data-reveal="90"
          className="font-serif"
          style={{
            margin: 0,
            fontWeight: 320,
            fontSize: 'clamp(2.9rem, 8.2vw, 6.6rem)',
            lineHeight: 1.02,
            letterSpacing: '-0.025em',
            maxWidth: '12ch',
          }}
        >
          {HERO.headline}{' '}
          <em style={{ fontStyle: 'italic', fontWeight: 340 }}>{HERO.headlineAccent}</em>.
        </h1>
        <p
          data-reveal="180"
          style={{
            marginTop: 28,
            fontSize: 'clamp(15px, 1.6vw, 17.5px)',
            lineHeight: 1.65,
            color: 'rgba(242,239,233,.72)',
            maxWidth: '52ch',
          }}
        >
          {HERO.subtitle}
        </p>
        <div
          data-reveal="270"
          className="flex flex-wrap items-center"
          style={{ marginTop: 44, gap: 28 }}
        >
          <GoldButton href={WHATSAPP_URL} variant="caramelo" padding="19px 38px">
            {HERO.cta}
          </GoldButton>
        </div>
      </div>

      <div
        data-hide-m=""
        aria-hidden="true"
        className="absolute flex flex-col items-center"
        style={{ right: 'clamp(24px, 5vw, 64px)', bottom: 120, gap: 12 }}
      >
        <span
          style={{
            fontSize: 9.5,
            letterSpacing: '0.34em',
            color: 'rgba(242,239,233,.45)',
            writingMode: 'vertical-rl',
          }}
        >
          SCROLL
        </span>
        <span
          style={{
            width: 1,
            height: 58,
            background: 'var(--gold)',
            animation: 'scrollline 2.4s ease-in-out infinite',
            animationPlayState: 'var(--anim-play)',
          }}
        />
      </div>

      <div
        className="relative"
        style={{
          borderTop: '1px solid color-mix(in srgb, var(--gold) 25%, transparent)',
          background: 'rgba(28,27,26,.4)',
        }}
      >
        <div
          data-cred=""
          className="mx-auto flex flex-wrap items-stretch"
          style={{ maxWidth: 1280, padding: '0 clamp(20px, 6vw, 72px)' }}
        >
          {HERO.credentials.map((cred, index) => {
            const isFirst = index === 0;
            const isLast = index === HERO.credentials.length - 1;
            const padding = isFirst
              ? '17px 28px 17px 0'
              : isLast
                ? '17px 0 17px 28px'
                : '17px 28px';
            return (
              <div key={cred} className="flex" style={{ alignItems: 'stretch' }}>
                {!isFirst && (
                  <span
                    data-hide-m=""
                    style={{
                      width: 1,
                      background: 'color-mix(in srgb, var(--gold) 35%, transparent)',
                    }}
                  />
                )}
                <span
                  data-cred-item=""
                  className="uppercase"
                  style={{
                    padding,
                    fontSize: 10.5,
                    letterSpacing: '0.24em',
                    color: 'rgba(242,239,233,.62)',
                  }}
                >
                  {cred}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
