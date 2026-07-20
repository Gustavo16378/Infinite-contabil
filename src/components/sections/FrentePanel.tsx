import { Diamond } from '../ui/Diamond';
import type { Frente } from '../../data/frentes';

interface FrentePanelProps {
  frente: Frente;
  /** Fecha a lista com borda inferior (último painel). */
  last?: boolean;
}

// Um painel de frente de atuação: imagem com parallax sutil + numeração
// editorial em outline + título serifado + subserviços. Alterna lados.
export function FrentePanel({ frente, last = false }: FrentePanelProps) {
  const imageRight = frente.imageSide === 'right';
  const gradient = imageRight
    ? 'linear-gradient(160deg, rgba(28,27,26,.12) 0%, rgba(28,27,26,.5) 100%)'
    : 'linear-gradient(200deg, rgba(28,27,26,.12) 0%, rgba(28,27,26,.5) 100%)';

  return (
    <article
      data-collapse=""
      className="mx-auto grid items-center"
      style={{
        maxWidth: 1360,
        padding: '0 clamp(20px, 4vw, 48px)',
        gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)',
        gap: 'clamp(32px, 5vw, 88px)',
        borderTop: '1px solid rgba(174,131,64,.2)',
        borderBottom: last ? '1px solid rgba(174,131,64,.2)' : undefined,
      }}
    >
      <div
        data-reveal="0"
        className="relative overflow-hidden"
        style={{
          borderRadius: 2,
          height: 'clamp(340px, 70vh, 760px)',
          margin: 'clamp(40px, 5vw, 72px) 0',
          gridColumn: imageRight ? 2 : undefined,
          gridRow: imageRight ? 1 : undefined,
        }}
      >
        <div data-parallax="" style={{ position: 'absolute', left: 0, right: 0, top: '-8%', height: '116%' }}>
          <img src={frente.image} alt={frente.imageAlt} loading="lazy" className="frente-img" />
        </div>
        <div className="absolute inset-0" style={{ background: gradient, pointerEvents: 'none' }} />
      </div>

      <div
        data-reveal="120"
        className="relative"
        style={{
          padding: 'clamp(20px, 3vw, 48px) 0 clamp(48px, 5vw, 72px)',
          gridColumn: imageRight ? 1 : undefined,
          gridRow: imageRight ? 1 : undefined,
        }}
      >
        <span
          aria-hidden="true"
          className="absolute font-serif"
          style={{
            top: 'clamp(-18px, -1vw, -10px)',
            left: -8,
            fontWeight: 300,
            fontSize: 'clamp(120px, 14vw, 200px)',
            lineHeight: 1,
            color: 'transparent',
            WebkitTextStroke: '1px rgba(174,131,64,.32)',
            userSelect: 'none',
            pointerEvents: 'none',
          }}
        >
          {frente.number}
        </span>
        <div className="relative" style={{ paddingTop: 'clamp(96px, 10vw, 150px)' }}>
          <h3
            className="m-0 font-serif"
            style={{ fontWeight: 400, fontSize: 'clamp(32px, 3.8vw, 54px)', lineHeight: 1.08 }}
          >
            {frente.title}
          </h3>
          <p
            style={{
              margin: '20px 0 0',
              fontSize: 15,
              lineHeight: 1.78,
              color: 'rgba(242,239,233,.68)',
              maxWidth: '50ch',
            }}
          >
            {frente.description}
          </p>
          <div className="flex flex-col" style={{ margin: '28px 0 0', gap: 14 }}>
            {frente.items.map((item) => (
              <div key={item} className="flex items-start" style={{ gap: 14 }}>
                <Diamond size={7} style={{ marginTop: 7 }} />
                <span style={{ fontSize: 14.5, lineHeight: 1.6, color: 'rgba(242,239,233,.72)' }}>
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}
