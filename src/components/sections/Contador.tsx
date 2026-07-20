import { SectionCorner } from '../ui/SectionCorner';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { Diamond } from '../ui/Diamond';
import { InfinityMark } from '../ui/InfinityMark';
import { CONTADOR } from '../../data/contador';

// Seção 05 — O contador. Retrato duotone (placeholder), texto em 1ª pessoa
// e citação destacada.
export function Contador() {
  return (
    <section
      id="contador"
      className="relative overflow-hidden"
      style={{ background: '#1C1B1A', padding: 'clamp(88px, 11vw, 150px) 0', scrollMarginTop: 78 }}
    >
      <div
        className="mx-auto flex items-center"
        style={{ maxWidth: 1360, padding: '0 clamp(20px, 4vw, 48px) clamp(48px, 6vw, 80px)', gap: 20 }}
        aria-hidden="true"
      >
        <span className="flex-1" style={{ height: 1, background: 'rgba(174,131,64,.25)' }} />
        <Diamond size={9} style={{ border: '1px solid rgba(174,131,64,.7)' }} />
        <span className="flex-1" style={{ height: 1, background: 'rgba(174,131,64,.25)' }} />
      </div>

      <InfinityMark
        strokeColor="rgba(174,131,64,.25)"
        style={{ bottom: '-18%', left: '-10%', width: 'min(48vw, 620px)', opacity: 0.5 }}
      />

      <div
        data-collapse=""
        className="relative mx-auto grid items-center"
        style={{
          maxWidth: 1360,
          padding: '0 clamp(20px, 4vw, 48px)',
          gridTemplateColumns: 'minmax(0, 0.85fr) minmax(0, 1.15fr)',
          gap: 'clamp(40px, 6vw, 96px)',
        }}
      >
        <SectionCorner label="05 — O CONTADOR" />

        <div data-reveal="0" className="relative" style={{ maxWidth: 460 }}>
          <div
            className="absolute"
            style={{
              top: 18,
              left: 18,
              right: -18,
              bottom: -18,
              border: '1px solid rgba(174,131,64,.35)',
              borderRadius: 2,
              pointerEvents: 'none',
            }}
          />
          <div className="relative overflow-hidden" style={{ aspectRatio: '3 / 4', borderRadius: 2 }}>
            <img
              src={CONTADOR.image}
              alt={CONTADOR.imageAlt}
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
              style={{ filter: 'grayscale(100%) sepia(55%) hue-rotate(-12deg) saturate(1.6) brightness(.78) contrast(1.12)' }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(180deg, rgba(28,27,26,.05) 40%, rgba(28,27,26,.55) 100%)',
                pointerEvents: 'none',
              }}
            />
            <p
              className="absolute m-0 font-mono uppercase"
              style={{ left: 20, bottom: 16, fontSize: 9, letterSpacing: '.22em', color: 'rgba(242,239,233,.7)' }}
            >
              {CONTADOR.imageCaption}
            </p>
          </div>
        </div>

        <div data-reveal="120">
          <SectionEyebrow label={CONTADOR.eyebrow} />
          <h2
            className="font-serif"
            style={{ margin: '22px 0 0', fontWeight: 300, fontSize: 'clamp(36px, 4.8vw, 64px)', lineHeight: 1.04 }}
          >
            {CONTADOR.name}
          </h2>
          <p
            className="font-mono font-medium uppercase"
            style={{ margin: '12px 0 0', fontSize: 11, letterSpacing: '0.24em', color: 'rgba(174,131,64,.9)' }}
          >
            {CONTADOR.role}
          </p>
          {CONTADOR.paragraphs.map((text, index) => (
            <p
              key={index}
              style={{
                margin: index === 0 ? '28px 0 0' : '16px 0 0',
                fontSize: 15,
                lineHeight: 1.8,
                color: 'rgba(242,239,233,.7)',
                maxWidth: '56ch',
              }}
            >
              {text}
            </p>
          ))}
          <div style={{ margin: '36px 0 0', padding: '28px 0 0', borderTop: '1px solid rgba(174,131,64,.28)' }}>
            <p
              className="m-0 font-serif"
              style={{
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 'clamp(22px, 2.4vw, 32px)',
                lineHeight: 1.4,
                color: '#F2EFE9',
                maxWidth: '30ch',
                textWrap: 'pretty',
              }}
            >
              {'“'}
              {CONTADOR.quote}
              {'”'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
