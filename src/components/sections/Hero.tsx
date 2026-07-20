import { GoldButton } from '../ui/GoldButton';
import { Diamond } from '../ui/Diamond';
import { InfinityMark } from '../ui/InfinityMark';
import { HERO, HERO_IMAGE } from '../../data/hero';
import { WHATSAPP_URL } from '../../data/contato';

// Seção 01 — Hero fullscreen com imagem de fundo, headline editorial gigante,
// barra de credenciais e indicador de scroll animado.
export function Hero() {
  return (
    <header
      id="inicio"
      className="relative flex flex-col justify-end overflow-hidden"
      style={{ minHeight: '100svh', background: '#1C1B1A', scrollMarginTop: 78 }}
    >
      <img
        src={HERO_IMAGE}
        alt={HERO.imageAlt}
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ filter: 'grayscale(35%) contrast(1.08) brightness(.8)' }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(0deg, rgba(28,27,26,.92) 0%, rgba(28,27,26,.66) 55%, rgba(28,27,26,.5) 100%)',
        }}
      />
      <InfinityMark
        strokeColor="rgba(174,131,64,.4)"
        style={{ top: '-6%', right: '-14%', width: 'min(58vw, 840px)', opacity: 0.8 }}
      />

      <div
        className="relative mx-auto w-full"
        style={{
          maxWidth: 1360,
          padding: '150px clamp(20px, 4vw, 48px) 0',
          boxSizing: 'border-box',
        }}
      >
        <p
          data-reveal="0"
          className="m-0 font-mono font-medium uppercase text-gold"
          style={{ fontSize: 11, letterSpacing: '0.42em' }}
        >
          {HERO.eyebrow}
        </p>
        <h1
          data-reveal="90"
          className="font-serif"
          style={{
            margin: '30px 0 0',
            fontWeight: 300,
            fontSize: 'clamp(52px, 8.6vw, 118px)',
            lineHeight: 0.98,
            letterSpacing: '-0.015em',
            textWrap: 'balance',
          }}
        >
          {HERO.headline[0]}
          <br />
          {HERO.headline[1]}
          <br />
          <em style={{ fontStyle: 'italic', color: '#AE8340', fontWeight: 300 }}>
            {HERO.headlineAccent}
          </em>
        </h1>
        <div data-reveal="180" style={{ margin: '40px 0 0', width: 88, height: 1, background: '#AE8340' }} />
        <p
          data-reveal="220"
          style={{
            margin: '26px 0 0',
            fontSize: 'clamp(15px, 1.4vw, 17px)',
            lineHeight: 1.7,
            color: 'rgba(242,239,233,.74)',
            maxWidth: '52ch',
          }}
        >
          {HERO.subtitle}
        </p>
        <div
          data-reveal="300"
          className="flex flex-wrap items-center"
          style={{ margin: '44px 0 0', gap: 28 }}
        >
          <GoldButton href={WHATSAPP_URL}>{HERO.cta}</GoldButton>
        </div>
      </div>

      <div
        data-anim=""
        data-hide-m=""
        aria-hidden="true"
        className="absolute"
        style={{
          left: '50%',
          bottom: 96,
          width: 1,
          height: 58,
          background: 'rgba(174,131,64,.75)',
          transformOrigin: 'top',
          animation: 'omPulse 2.4s ease-in-out infinite',
        }}
      />

      <div
        className="relative mx-auto w-full"
        style={{ maxWidth: 1360, margin: '72px auto 0', padding: '0 clamp(20px, 4vw, 48px)', boxSizing: 'border-box' }}
      >
        <div
          data-cred=""
          data-collapse-2=""
          className="grid"
          style={{
            borderTop: '1px solid rgba(174,131,64,.3)',
            gridTemplateColumns: 'repeat(4, 1fr)',
          }}
        >
          {HERO.credentials.map((cred, index) => (
            <div
              key={cred}
              className="flex items-center"
              style={{
                gap: 12,
                padding: index === 0 ? '20px 8px 22px' : '20px 8px 22px 24px',
                borderLeft: index === 0 ? undefined : '1px solid rgba(174,131,64,.25)',
              }}
            >
              <Diamond size={6} />
              <span
                className="font-mono uppercase"
                style={{ fontSize: 10.5, letterSpacing: '.22em', color: 'rgba(242,239,233,.6)' }}
              >
                {cred}
              </span>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
}
