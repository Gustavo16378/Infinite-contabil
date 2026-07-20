import { SectionCorner } from '../ui/SectionCorner';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { Diamond } from '../ui/Diamond';
import { SEGMENTOS, SEGMENTOS_CTA, PARA_QUEM_HEADING } from '../../data/segmentos';
import { WHATSAPP_URL } from '../../data/contato';

// Seção 04 — Para quem. Grid de segmentos atendidos + card de convite.
export function ParaQuem() {
  return (
    <section
      id="paraquem"
      style={{ background: '#262422', padding: 'clamp(88px, 11vw, 150px) 0', scrollMarginTop: 78 }}
    >
      <div className="shell relative">
        <SectionCorner label="04 — PARA QUEM" />
        <div data-reveal="0" style={{ maxWidth: 760 }}>
          <SectionEyebrow label={PARA_QUEM_HEADING.eyebrow} />
          <h2
            className="font-serif"
            style={{ margin: '22px 0 0', fontWeight: 300, fontSize: 'clamp(34px, 4.6vw, 64px)', lineHeight: 1.05 }}
          >
            {PARA_QUEM_HEADING.title}
          </h2>
        </div>

        <div
          data-collapse=""
          className="grid"
          style={{
            marginTop: 'clamp(48px, 6vw, 80px)',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 'clamp(36px, 4vw, 64px) clamp(32px, 4vw, 72px)',
          }}
        >
          {SEGMENTOS.map((segmento, index) => (
            <div
              key={segmento.title}
              data-reveal={(index % 3) * 80}
              style={{ borderTop: '1px solid rgba(174,131,64,.28)', paddingTop: 24 }}
            >
              <Diamond size={8} />
              <h3
                className="font-serif"
                style={{ margin: '18px 0 0', fontWeight: 400, fontSize: 'clamp(21px, 2vw, 26px)', lineHeight: 1.2 }}
              >
                {segmento.title}
              </h3>
              <p style={{ margin: '10px 0 0', fontSize: 14, lineHeight: 1.7, color: 'rgba(242,239,233,.58)' }}>
                {segmento.description}
              </p>
            </div>
          ))}

          <div
            data-reveal="160"
            className="flex flex-col justify-between"
            style={{ borderTop: '1px solid rgba(174,131,64,.28)', paddingTop: 24, gap: 16 }}
          >
            <p
              className="m-0 font-serif"
              style={{
                fontStyle: 'italic',
                fontWeight: 300,
                fontSize: 'clamp(19px, 1.9vw, 24px)',
                lineHeight: 1.35,
                color: 'rgba(242,239,233,.85)',
              }}
            >
              {SEGMENTOS_CTA.question}
            </p>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="gold-link self-start"
              style={{ fontSize: 12, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase' }}
            >
              {SEGMENTOS_CTA.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
