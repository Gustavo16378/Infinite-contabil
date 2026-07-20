import { SectionCorner } from '../ui/SectionCorner';
import { NUMEROS, NUMEROS_DISCLAIMER } from '../../data/numeros';

// Seção 02 — Em números. Contadores animados por IntersectionObserver
// (ver useCounters). Valores marcados como placeholder em /data/numeros.ts.
export function Numeros() {
  return (
    <section
      id="numeros"
      style={{
        background: '#1C1B1A',
        borderBottom: '1px solid rgba(174,131,64,.18)',
        padding: 'clamp(72px, 9vw, 130px) 0',
      }}
    >
      <div className="shell relative">
        <SectionCorner label="02 — EM NÚMEROS" />
        <div
          data-collapse-2=""
          className="grid"
          style={{ gridTemplateColumns: 'repeat(4, 1fr)', gap: 'clamp(32px, 4vw, 56px)' }}
        >
          {NUMEROS.map((numero, index) => (
            <div key={numero.label} data-reveal={index * 90}>
              <p
                data-count={numero.value}
                data-prefix={numero.prefix}
                className="m-0 font-serif text-gold"
                style={{
                  fontWeight: 300,
                  fontSize: 'clamp(54px, 6.4vw, 96px)',
                  lineHeight: 1,
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {numero.prefix}
                {numero.value}
              </p>
              <p
                className="font-mono uppercase"
                style={{
                  margin: '16px 0 0',
                  fontSize: 10.5,
                  letterSpacing: '.24em',
                  color: 'rgba(242,239,233,.55)',
                }}
              >
                {numero.label}
              </p>
            </div>
          ))}
        </div>
        <p
          className="font-mono"
          style={{
            margin: 'clamp(40px, 5vw, 64px) 0 0',
            textAlign: 'right',
            fontSize: 10,
            letterSpacing: '.18em',
            color: 'rgba(242,239,233,.3)',
          }}
        >
          {NUMEROS_DISCLAIMER}
        </p>
      </div>
    </section>
  );
}
