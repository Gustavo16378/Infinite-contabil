import { useState, type CSSProperties } from 'react';
import { MARQUEE_ITEMS } from '../../data/marquee';
import { Diamond } from '../ui/Diamond';

// Seção 03 — faixa marquee (aria-hidden, decorativa). Frentes em caps separadas
// por losango caramelo; a lista é duplicada em dois grupos para o loop contínuo.
const itemStyle: CSSProperties = {
  fontFamily: "'Fraunces', Georgia, serif",
  fontWeight: 340,
  fontSize: 'clamp(1.05rem, 1.9vw, 1.5rem)',
  letterSpacing: '.14em',
  textTransform: 'uppercase',
  color: 'rgba(242,239,233,.85)',
  padding: '0 30px',
  whiteSpace: 'nowrap',
};

function Group() {
  return (
    <div style={{ display: 'flex', alignItems: 'center' }}>
      {MARQUEE_ITEMS.map((item) => (
        <span key={item} style={{ display: 'flex', alignItems: 'center' }}>
          <span style={itemStyle}>{item}</span>
          <Diamond filled color="var(--gold-bright)" size={8} />
        </span>
      ))}
    </div>
  );
}

export function Marquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      aria-hidden="true"
      style={{
        overflow: 'hidden',
        background: '#1C1B1A',
        borderBottom: '1px solid color-mix(in srgb, var(--gold) 12%, transparent)',
        padding: '26px 0',
      }}
    >
      <div
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        style={{
          display: 'flex',
          width: 'max-content',
          alignItems: 'center',
          animation: 'marquee var(--marquee-dur) linear infinite',
          animationPlayState: paused ? 'paused' : 'var(--anim-play)',
        }}
      >
        <Group />
        <Group />
      </div>
    </div>
  );
}
