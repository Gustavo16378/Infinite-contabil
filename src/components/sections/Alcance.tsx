import { SectionEyebrow } from '../ui/SectionEyebrow';
import { GoldButton } from '../ui/GoldButton';
import { MapaTocantins } from './MapaTocantins';
import { ALCANCE } from '../../data/alcance';
import { WHATSAPP_URL } from '../../data/contato';

// Seção Alcance — fundo escuro com glow âmbar radial. Bloco de texto à
// esquerda e o mapa do Tocantins à direita (empilha em ≤900px via data-stack).
export function Alcance() {
  return (
    <section
      id="alcance"
      style={{
        background:
          'radial-gradient(900px 560px at 66% 42%, rgba(201,151,83,.07), transparent 62%), #1C1B1A',
        scrollMarginTop: 78,
      }}
    >
      <div
        data-stack=""
        style={{
          maxWidth: 1280,
          margin: '0 auto',
          padding: 'clamp(84px, 13vh, 150px) clamp(20px, 6vw, 72px)',
          display: 'flex',
          alignItems: 'center',
          gap: 'clamp(40px, 6vw, 84px)',
        }}
      >
        <div style={{ flex: '1 1 40%' }}>
          <div data-reveal="">
            <SectionEyebrow label={ALCANCE.eyebrow} color="var(--gold-bright)" />
          </div>

          <h2
            data-reveal="80"
            className="font-serif"
            style={{
              marginTop: 24,
              fontWeight: 330,
              fontSize: 'clamp(2.1rem, 4.4vw, 3.7rem)',
              lineHeight: 1.08,
              letterSpacing: '-.02em',
              maxWidth: '16ch',
            }}
          >
            {ALCANCE.title} <em>{ALCANCE.titleAccent}</em>
          </h2>

          <p
            data-reveal="150"
            style={{
              marginTop: 26,
              fontSize: 15.5,
              lineHeight: 1.75,
              color: 'rgba(242,239,233,.7)',
              maxWidth: '46ch',
            }}
          >
            {ALCANCE.paragraph}
          </p>

          <div data-reveal="210" style={{ marginTop: 36 }}>
            <GoldButton variant="ghost" href={WHATSAPP_URL} padding="15px 28px">
              Entrar em contato →
            </GoldButton>
          </div>
        </div>

        <div
          data-reveal="120"
          style={{ flex: '1 1 60%', display: 'flex', justifyContent: 'center' }}
        >
          <MapaTocantins />
        </div>
      </div>
    </section>
  );
}
