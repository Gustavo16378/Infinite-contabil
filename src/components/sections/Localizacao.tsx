import type { CSSProperties } from 'react';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { GoldButton } from '../ui/GoldButton';
import { LOCALIZACAO } from '../../data/localizacao';
import {
  ADDRESS,
  HOURS,
  WHATSAPP_NUMBER,
  WHATSAPP_URL,
  MAPS_EMBED_URL,
  MAPS_ROUTE_URL,
} from '../../data/contato';

// E-mail institucional. Placeholder até haver uma fonte única em /data/contato.ts
// (não é editável nesta seção); mantém o site publicável com o canal previsto no
// protótipo. Ver "concerns" do retorno.
const EMAIL = 'contato@infinitecontabil.com.br';

// WhatsApp legível derivado do número base (E.164) — sem hardcode do texto:
// 556399661444 → +55 63 9966-1444.
const WA_DISPLAY = `+${WHATSAPP_NUMBER.slice(0, 2)} ${WHATSAPP_NUMBER.slice(
  2,
  4,
)} ${WHATSAPP_NUMBER.slice(4, 8)}-${WHATSAPP_NUMBER.slice(8)}`;

const labelStyle: CSSProperties = {
  display: 'block',
  fontSize: 10,
  letterSpacing: '.26em',
  textTransform: 'uppercase',
  color: 'rgba(242,239,233,.42)',
};

const valueStyle: CSSProperties = {
  display: 'block',
  marginTop: 7,
  fontSize: 15,
  lineHeight: 1.6,
  color: 'rgba(242,239,233,.85)',
};

// Divide o título na parte destacada em dourado ("Palmas, " + <em>Tocantins</em> + ".").
const [titleBefore, titleAfter] = LOCALIZACAO.title.split(LOCALIZACAO.titleAccent);

// Seção 12 — Localização (v2). Mapa embutido (filtro CSS na paleta charcoal) +
// bloco lateral com endereço, atendimento e canais de contato. Fundo escuro.
export function Localizacao() {
  return (
    <section
      id="localizacao"
      style={{
        background:
          'radial-gradient(820px 520px at 8% 100%,rgba(201,151,83,.07),transparent 62%),#1C1B1A',
        scrollMarginTop: 78,
      }}
    >
      {/* data-stack-reverse: no mobile o bloco de texto sobe e o mapa desce, para a
          seção abrir pelo título ("Onde estamos") e não por um mapa sem contexto. */}
      <div
        data-stack-reverse=""
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: 'clamp(72px,10vh,120px) clamp(20px,6vw,72px)',
          display: 'flex',
          gap: 'clamp(36px,5vw,72px)',
          alignItems: 'center',
        }}
      >
        {/* Mapa: wrapper com borda dourada 1px + filtro para sentar na paleta escura.
            O iframe é posicionado em inset:0 — `height:100%` contra um pai de altura
            automática não resolve e o embed colapsava para a altura padrão. */}
        <div
          data-reveal=""
          data-map-frame=""
          style={{
            position: 'relative',
            flex: '1 1 55%',
            border: '1px solid color-mix(in srgb,var(--gold) 30%,transparent)',
            minHeight: 'clamp(320px,46vh,520px)',
            background: '#232120',
            alignSelf: 'stretch',
          }}
        >
          <iframe
            title={LOCALIZACAO.mapTitle}
            src={MAPS_EMBED_URL}
            loading="lazy"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'block',
              width: '100%',
              height: '100%',
              border: 0,
              filter:
                'invert(0.88) grayscale(0.25) contrast(0.82) brightness(1.15) sepia(0.18)',
            }}
          />
        </div>

        {/* Bloco de informações */}
        <div
          style={{
            flex: '1 1 45%',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            color: '#F2EFE9',
          }}
        >
          <div data-reveal="">
            <SectionEyebrow
              label={LOCALIZACAO.eyebrow}
              color="rgba(242,239,233,.6)"
            />
          </div>

          <h2
            data-reveal="80"
            className="font-serif"
            style={{
              marginTop: 22,
              fontWeight: 330,
              fontSize: 'clamp(2rem,3.6vw,3rem)',
              lineHeight: 1.08,
              letterSpacing: '-.02em',
            }}
          >
            {titleBefore}
            <em style={{ color: 'var(--gold-bright)' }}>
              {LOCALIZACAO.titleAccent}
            </em>
            {titleAfter}
          </h2>

          <div
            data-reveal="140"
            style={{
              marginTop: 34,
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
            }}
          >
            <div>
              <span style={labelStyle}>{LOCALIZACAO.addressLabel}</span>
              <span style={valueStyle}>
                {ADDRESS.line1}
                <br />
                {ADDRESS.line2}
              </span>
            </div>

            <div>
              <span style={labelStyle}>{LOCALIZACAO.hoursLabel}</span>
              <span style={valueStyle}>
                {HOURS.map((hour) => (
                  <span key={hour.label} style={{ display: 'block' }}>
                    {hour.label} · {hour.value}
                  </span>
                ))}
              </span>
            </div>

            <div>
              <span style={labelStyle}>Contato</span>
              <span style={{ ...valueStyle, lineHeight: 1.7 }}>
                <a
                  href={WHATSAPP_URL}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: 'rgba(242,239,233,.85)' }}
                >
                  WhatsApp {WA_DISPLAY}
                </a>
                <br />
                <a href={`mailto:${EMAIL}`} style={{ color: 'rgba(242,239,233,.85)' }}>
                  {EMAIL}
                </a>
              </span>
            </div>
          </div>

          <GoldButton
            href={MAPS_ROUTE_URL}
            variant="ghost"
            padding="15px 28px"
            style={{
              marginTop: 38,
              alignSelf: 'flex-start',
              fontSize: 11.5,
              letterSpacing: '.2em',
            }}
          >
            {LOCALIZACAO.routeCta}
          </GoldButton>
        </div>
      </div>
    </section>
  );
}
