import { SectionCorner } from '../ui/SectionCorner';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { LOCALIZACAO } from '../../data/localizacao';
import {
  ADDRESS,
  HOURS,
  WHATSAPP_URL,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  MAPS_EMBED_URL,
  MAPS_ROUTE_URL,
} from '../../data/contato';

const labelStyle: React.CSSProperties = {
  margin: 0,
  fontSize: 10,
  fontWeight: 500,
  letterSpacing: '.28em',
  textTransform: 'uppercase',
  color: 'rgba(174,131,64,.9)',
};

// Seção 09 — Localização (NOVA). Mesmo idioma visual do protótipo:
// mapa com borda dourada 1px e filtro CSS para sentar na paleta charcoal +
// bloco lateral com endereço, horários e canais de contato.
export function Localizacao() {
  return (
    <section
      id="localizacao"
      style={{
        background: '#262422',
        borderTop: '1px solid rgba(174,131,64,.16)',
        padding: 'clamp(88px, 11vw, 150px) 0',
        scrollMarginTop: 78,
      }}
    >
      <div className="shell relative">
        <SectionCorner label="09 — LOCALIZAÇÃO" />
        <div data-reveal="0" style={{ maxWidth: 760 }}>
          <SectionEyebrow label={LOCALIZACAO.eyebrow} />
          <h2
            className="font-serif"
            style={{ margin: '22px 0 0', fontWeight: 300, fontSize: 'clamp(34px, 4.6vw, 64px)', lineHeight: 1.05 }}
          >
            {LOCALIZACAO.title}
          </h2>
          <p
            style={{ margin: '24px 0 0', fontSize: 15, lineHeight: 1.75, color: 'rgba(242,239,233,.62)', maxWidth: '52ch' }}
          >
            {LOCALIZACAO.intro}
          </p>
        </div>

        <div
          data-collapse=""
          className="grid items-stretch"
          style={{
            marginTop: 'clamp(48px, 6vw, 80px)',
            gridTemplateColumns: 'minmax(0, 1.15fr) minmax(0, 0.85fr)',
            gap: 'clamp(32px, 4vw, 64px)',
          }}
        >
          {/* Mapa: wrapper de borda dourada 1px + filtro para a paleta charcoal */}
          <div
            data-reveal="0"
            className="relative overflow-hidden"
            style={{ border: '1px solid rgba(174,131,64,.35)', borderRadius: 2, minHeight: 'clamp(320px, 46vh, 520px)' }}
          >
            <iframe
              src={MAPS_EMBED_URL}
              title={LOCALIZACAO.mapTitle}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="absolute inset-0 h-full w-full"
              style={{ border: 0, filter: 'grayscale(1) invert(0.9) contrast(0.9)' }}
            />
          </div>

          {/* Bloco lateral */}
          <div data-reveal="120" className="flex flex-col" style={{ gap: 28 }}>
            <div>
              <p style={labelStyle} className="font-mono">
                {LOCALIZACAO.addressLabel}
              </p>
              <p className="font-serif" style={{ margin: '14px 0 0', fontWeight: 300, fontSize: 'clamp(20px, 2vw, 26px)', lineHeight: 1.3 }}>
                {ADDRESS.line1}
              </p>
              <p style={{ margin: '6px 0 0', fontSize: 14, lineHeight: 1.6, color: 'rgba(242,239,233,.58)' }}>
                {ADDRESS.line2}
              </p>
            </div>

            <div style={{ borderTop: '1px solid rgba(174,131,64,.2)', paddingTop: 24 }}>
              <p style={labelStyle} className="font-mono">
                {LOCALIZACAO.hoursLabel}
              </p>
              <div className="flex flex-col" style={{ margin: '14px 0 0', gap: 8 }}>
                {HOURS.map((hour) => (
                  <div key={hour.label} className="flex items-baseline justify-between" style={{ gap: 16 }}>
                    <span style={{ fontSize: 14, color: 'rgba(242,239,233,.7)' }}>{hour.label}</span>
                    <span className="font-mono" style={{ fontSize: 12.5, letterSpacing: '.06em', color: 'rgba(242,239,233,.5)' }}>
                      {hour.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col" style={{ borderTop: '1px solid rgba(174,131,64,.2)', paddingTop: 24, gap: 14 }}>
              <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="footer-link" style={{ fontSize: 14 }}>
                WhatsApp direto
              </a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="footer-link" style={{ fontSize: 14 }}>
                Instagram · {INSTAGRAM_HANDLE}
              </a>
            </div>

            <a
              href={MAPS_ROUTE_URL}
              target="_blank"
              rel="noreferrer"
              className="nav-cta self-start"
              style={{
                fontSize: 11.5,
                fontWeight: 600,
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                padding: '13px 26px',
                borderRadius: 2,
              }}
            >
              {LOCALIZACAO.routeCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
