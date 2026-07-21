import { useState } from 'react';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { FaqItem } from './FaqItem';
import { FAQ, FAQ_HEADING } from '../../data/faq';

// Seção 11 — FAQ. Fundo escuro com brilho radial âmbar, coluna única (860px).
// Accordion acessível: um item aberto por vez (useState<number | null>).
export function Faq() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section
      id="faq"
      style={{
        background:
          'radial-gradient(760px 480px at 88% 4%, rgba(201,151,83,.06), transparent 62%), #1C1B1A',
        scrollMarginTop: 78,
      }}
    >
      <div
        style={{
          maxWidth: 860,
          margin: '0 auto',
          padding: 'clamp(84px, 13vh, 150px) clamp(20px, 6vw, 72px)',
        }}
      >
        <div data-reveal="">
          <SectionEyebrow label={FAQ_HEADING.eyebrow} color="rgba(242,239,233,.6)" />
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
          }}
        >
          Perguntas <em>frequentes</em>.
        </h2>

        <div style={{ marginTop: 'clamp(36px, 5vh, 56px)' }}>
          {FAQ.map((item, index) => (
            <FaqItem
              key={item.question}
              item={item}
              index={index}
              open={openIndex === index}
              onToggle={() => setOpenIndex(openIndex === index ? null : index)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
