import { SectionCorner } from '../ui/SectionCorner';
import { InfinityMark } from '../ui/InfinityMark';
import { GoldButton } from '../ui/GoldButton';
import { CTA } from '../../data/cta';
import { WHATSAPP_URL } from '../../data/contato';

// Seção 10 — CTA final. Símbolo infinito dourado ao fundo, convite ao WhatsApp.
// É a âncora #contato.
export function CtaFinal() {
  return (
    <section
      id="contato"
      className="relative overflow-hidden"
      style={{ background: '#1C1B1A', padding: 'clamp(120px, 16vw, 200px) 0', scrollMarginTop: 78 }}
    >
      <img
        src={CTA.backgroundImage}
        alt=""
        loading="lazy"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ filter: 'grayscale(60%) brightness(.6)' }}
      />
      <div className="absolute inset-0" style={{ background: 'rgba(28,27,26,.93)' }} />
      <InfinityMark
        strokeColor="rgba(174,131,64,.3)"
        style={{ top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: 'min(84vw, 780px)', opacity: 0.55 }}
      />

      <div
        data-reveal="0"
        className="relative mx-auto text-center"
        style={{ maxWidth: 920, padding: '0 clamp(20px, 4vw, 48px)' }}
      >
        <SectionCorner label="10 — CONTATO" top={-60} />
        <p
          className="m-0 font-mono font-medium uppercase text-gold"
          style={{ fontSize: 11, letterSpacing: '0.34em' }}
        >
          {CTA.eyebrow}
        </p>
        <h2
          className="font-serif"
          style={{ margin: '26px 0 0', fontWeight: 300, fontSize: 'clamp(40px, 5.8vw, 84px)', lineHeight: 1.02, textWrap: 'pretty' }}
        >
          {CTA.title}{' '}
          <em style={{ fontStyle: 'italic', color: '#AE8340' }}>{CTA.titleAccent}</em>
        </h2>
        <p style={{ margin: '26px 0 0', fontSize: 'clamp(15px, 1.4vw, 17px)', lineHeight: 1.7, color: 'rgba(242,239,233,.68)' }}>
          {CTA.subtitle}
        </p>
        <div className="flex justify-center" style={{ margin: '44px 0 0' }}>
          <GoldButton href={WHATSAPP_URL} padding="19px 46px">
            {CTA.button}
          </GoldButton>
        </div>
        <p
          className="font-mono uppercase"
          style={{ margin: '22px 0 0', fontSize: 10, letterSpacing: '.22em', color: 'rgba(242,239,233,.45)' }}
        >
          {CTA.note}
        </p>
      </div>
    </section>
  );
}
