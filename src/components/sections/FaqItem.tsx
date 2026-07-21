import type { FaqItem as FaqItemData } from '../../data/faq';

interface FaqItemProps {
  item: FaqItemData;
  index: number;
  open: boolean;
  onToggle: () => void;
}

// Item de FAQ acessível: button + aria-expanded, ícone "+" que rotaciona 45°,
// e painel com transição restrita (max-height/opacity — nunca transition-all).
export function FaqItem({ item, index, open, onToggle }: FaqItemProps) {
  const buttonId = `faq-q-${index}`;
  const panelId = `faq-a-${index}`;

  return (
    <div
      style={{
        margin: '0 -20px',
        padding: '0 20px',
        background: open ? '#242220' : 'transparent',
        borderBottom: `1px solid ${
          open ? 'color-mix(in srgb, var(--gold) 65%, transparent)' : 'rgba(242,239,233,.12)'
        }`,
        transition: 'background .45s ease, border-color .45s ease',
      }}
    >
      <button
        id={buttonId}
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center font-serif text-offwhite hover:text-gold"
        style={{
          justifyContent: 'space-between',
          gap: 24,
          background: 'none',
          border: 0,
          cursor: 'pointer',
          padding: '25px 0',
          textAlign: 'left',
          fontWeight: 380,
          fontSize: 'clamp(1.08rem, 2vw, 1.32rem)',
          letterSpacing: '-.01em',
          transition: 'color .3s ease',
        }}
      >
        <span>{item.question}</span>
        <span
          aria-hidden="true"
          className="font-serif text-gold"
          style={{
            flex: 'none',
            fontWeight: 300,
            fontSize: 30,
            lineHeight: 0.9,
            transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
            transition: 'transform .45s cubic-bezier(.2,.6,.2,1)',
          }}
        >
          +
        </span>
      </button>
      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        style={{
          overflow: 'hidden',
          maxHeight: open ? 360 : 0,
          opacity: open ? 1 : 0,
          transition: 'max-height .55s cubic-bezier(.2,.6,.2,1), opacity .45s ease',
        }}
      >
        <p
          style={{
            margin: 0,
            padding: '0 44px 28px 0',
            fontSize: 15,
            lineHeight: 1.75,
            color: 'rgba(242,239,233,.66)',
            maxWidth: '62ch',
          }}
        >
          {item.answer}
        </p>
      </div>
    </div>
  );
}
