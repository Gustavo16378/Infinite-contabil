import type { FaqItem as FaqItemData } from '../../data/faq';

interface FaqItemProps {
  item: FaqItemData;
  index: number;
  open: boolean;
  last: boolean;
  onToggle: () => void;
}

// Item de FAQ acessível: button + aria-expanded, ícone "+" que rotaciona,
// e animação de altura suave (grid-template-rows 0fr → 1fr).
export function FaqItem({ item, index, open, last, onToggle }: FaqItemProps) {
  const buttonId = `faq-q-${index}`;
  const panelId = `faq-a-${index}`;

  return (
    <div
      data-faq=""
      style={{
        borderTop: '1px solid rgba(174,131,64,.22)',
        borderBottom: last ? '1px solid rgba(174,131,64,.22)' : undefined,
      }}
    >
      <button
        id={buttonId}
        onClick={onToggle}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between font-serif text-offwhite"
        style={{
          gap: 24,
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          padding: '26px 0',
          textAlign: 'left',
          fontWeight: 400,
          fontSize: 'clamp(18px, 2vw, 23px)',
          lineHeight: 1.3,
        }}
      >
        <span>{item.question}</span>
        <span
          aria-hidden="true"
          className="inline-flex shrink-0 items-center justify-center font-sans text-gold"
          style={{
            width: 34,
            height: 34,
            border: '1px solid rgba(174,131,64,.5)',
            borderRadius: 2,
            fontSize: 18,
            lineHeight: 1,
            transform: open ? 'rotate(45deg)' : 'rotate(0deg)',
            backgroundColor: open ? 'rgba(174,131,64,.12)' : 'transparent',
            transition: 'transform .4s cubic-bezier(.22,.61,.36,1), background-color .3s ease',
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
          display: 'grid',
          gridTemplateRows: open ? '1fr' : '0fr',
          opacity: open ? 1 : 0,
          transition: 'grid-template-rows .45s cubic-bezier(.22,.61,.36,1), opacity .4s ease',
        }}
      >
        <div style={{ overflow: 'hidden' }}>
          <p
            style={{
              margin: 0,
              padding: '0 44px 28px 0',
              fontSize: 15,
              lineHeight: 1.75,
              color: 'rgba(242,239,233,.65)',
              maxWidth: '62ch',
            }}
          >
            {item.answer}
          </p>
        </div>
      </div>
    </div>
  );
}
