import { GoldButton } from '../ui/GoldButton';
import { CTA } from '../../data/cta';
import { WHATSAPP_NUMBER, waLink } from '../../data/contato';

// Seção 13 — CTA final. Fundo escuro com imagem full-bleed, overlay radial âmbar
// + gradiente vertical charcoal. Convite centralizado ao WhatsApp. Âncora #contato.
export function CtaFinal() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden"
      style={{ background: '#1C1B1A', textAlign: 'center', scrollMarginTop: 78 }}
    >
      <img
        src={CTA.backgroundImage}
        alt=""
        loading="lazy"
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ filter: 'saturate(.65) brightness(.8)' }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(760px 460px at 82% 6%,rgba(201,151,83,.12),transparent 60%),linear-gradient(180deg,rgba(28,27,26,.95),rgba(28,27,26,.78) 50%,rgba(28,27,26,.95))',
        }}
      />

      <div
        className="relative mx-auto"
        style={{ maxWidth: 920, padding: 'clamp(110px, 17vh, 190px) clamp(20px, 6vw, 72px)' }}
      >
        <div
          data-reveal=""
          className="flex items-center justify-center"
          style={{ gap: 16 }}
        >
          <span style={{ width: 36, height: 1, background: 'var(--gold)' }} />
          <span
            className="uppercase"
            style={{ fontSize: 11.5, letterSpacing: '.3em', color: 'rgba(242,239,233,.65)' }}
          >
            {CTA.eyebrow}
          </span>
          <span style={{ width: 36, height: 1, background: 'var(--gold)' }} />
        </div>

        <h2
          data-reveal="90"
          className="font-serif"
          style={{
            marginTop: 30,
            fontWeight: 320,
            fontSize: 'clamp(2.5rem, 6vw, 4.9rem)',
            lineHeight: 1.05,
            letterSpacing: '-.02em',
          }}
        >
          {CTA.titleBefore}
          <em style={{ fontStyle: 'italic' }}>{CTA.titleAccent}</em>
          {CTA.titleAfter}
        </h2>

        <div
          data-reveal="180"
          className="flex flex-col items-center"
          style={{ marginTop: 44, gap: 22 }}
        >
          <GoldButton
            href={waLink(CTA.whatsappMessage)}
            variant="caramelo"
            padding="21px 46px"
            style={{ letterSpacing: '.2em' }}
          >
            {CTA.button}
          </GoldButton>
          <span
            className="uppercase"
            style={{ fontSize: 11, letterSpacing: '.22em', color: 'rgba(242,239,233,.55)' }}
          >
            {CTA.noteLabel}{' '}
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              style={{
                color: 'rgba(242,239,233,.8)',
                borderBottom: '1px solid color-mix(in srgb,var(--gold) 40%,transparent)',
              }}
            >
              {CTA.phoneDisplay}
            </a>
          </span>
        </div>
      </div>
    </section>
  );
}
