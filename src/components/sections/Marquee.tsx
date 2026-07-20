import { MARQUEE_ITEMS } from '../../data/marquee';

// Seção 03 — faixa marquee em outline dourado, animação CSS infinita.
// aria-hidden (decorativa). O texto é duplicado para o loop translateX(-50%).
const phrase = MARQUEE_ITEMS.join(' · ');
const line = `${phrase} · ${phrase} · `;

const spanStyle: React.CSSProperties = {
  fontWeight: 300,
  fontSize: 'clamp(56px, 8vw, 120px)',
  lineHeight: 1,
  textTransform: 'uppercase',
  letterSpacing: '.03em',
  color: 'transparent',
  WebkitTextStroke: '1px rgba(174,131,64,.45)',
  paddingRight: '.5em',
};

export function Marquee() {
  return (
    <div
      aria-hidden="true"
      className="overflow-hidden"
      style={{
        background: '#1C1B1A',
        borderBottom: '1px solid rgba(174,131,64,.18)',
        padding: 'clamp(20px, 3vw, 34px) 0',
      }}
    >
      <div
        data-anim=""
        className="flex font-serif"
        style={{
          whiteSpace: 'nowrap',
          width: 'max-content',
          animation: 'omMarquee 60s linear infinite',
        }}
      >
        <span style={spanStyle}>{line}</span>
        <span style={spanStyle}>{line}</span>
      </div>
    </div>
  );
}
