import { useState } from 'react';
import { SectionCorner } from '../ui/SectionCorner';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { FaqItem } from './FaqItem';
import { FAQ, FAQ_HEADING } from '../../data/faq';
import { WHATSAPP_URL } from '../../data/contato';

// Seção 08 — FAQ. Accordion acessível, um item aberto por vez.
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      style={{
        background: '#232120',
        borderTop: '1px solid rgba(174,131,64,.16)',
        padding: 'clamp(88px, 11vw, 150px) 0',
        scrollMarginTop: 78,
      }}
    >
      <div
        data-collapse=""
        className="shell relative grid items-start"
        style={{ gridTemplateColumns: 'minmax(0, 0.75fr) minmax(0, 1.25fr)', gap: 'clamp(40px, 6vw, 96px)' }}
      >
        <SectionCorner label="08 — FAQ" />
        <div data-reveal="0">
          <SectionEyebrow label={FAQ_HEADING.eyebrow} />
          <h2
            className="font-serif"
            style={{ margin: '22px 0 0', fontWeight: 300, fontSize: 'clamp(34px, 4vw, 56px)', lineHeight: 1.06 }}
          >
            {FAQ_HEADING.title}
          </h2>
          <p
            style={{ margin: '24px 0 0', fontSize: 14.5, lineHeight: 1.7, color: 'rgba(242,239,233,.6)', maxWidth: '38ch' }}
          >
            {FAQ_HEADING.helper}
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noreferrer"
            className="gold-link inline-block"
            style={{ marginTop: 18, fontSize: 12, fontWeight: 600, letterSpacing: '.16em', textTransform: 'uppercase' }}
          >
            {FAQ_HEADING.cta}
          </a>
        </div>

        <div data-reveal="120">
          {FAQ.map((item, index) => (
            <FaqItem
              key={item.question}
              item={item}
              index={index}
              last={index === FAQ.length - 1}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
