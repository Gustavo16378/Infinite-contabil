import { useState } from 'react';
import { SectionEyebrow } from '../ui/SectionEyebrow';
import { Diamond } from '../ui/Diamond';
import { InfinityMark } from '../ui/InfinityMark';
import {
  OBRIGACOES_HEADING,
  REGIME_TABS,
  obrigacoesPorRegime,
} from '../../data/obrigacoes';
import type { Regime } from '../../data/types';

// Seção 06 — Obrigações (escura). Agenda fiscal com tabs por regime tributário.
export function Obrigacoes() {
  const [tab, setTab] = useState<Regime>('simples');

  return (
    <section
      id="obrigacoes"
      style={{
        background:
          'radial-gradient(760px 520px at 90% 10%, rgba(201,151,83,.07), transparent 60%), #1C1B1A',
        color: '#F2EFE9',
        position: 'relative',
        overflow: 'hidden',
        scrollMarginTop: 78,
      }}
    >
      <InfinityMark
        strokeColor="rgba(201,151,83,.5)"
        style={{ right: '-7%', top: '26%', width: 'min(560px, 55vw)', opacity: 0.06 }}
      />

      <div
        style={{
          position: 'relative',
          maxWidth: 1080,
          margin: '0 auto',
          padding: 'clamp(84px, 13vh, 150px) clamp(20px, 6vw, 72px)',
        }}
      >
        <div data-reveal="">
          <SectionEyebrow
            label={OBRIGACOES_HEADING.eyebrow}
            color="rgba(242,239,233,.6)"
          />
        </div>

        <div
          data-reveal="80"
          style={{
            marginTop: 24,
            display: 'flex',
            alignItems: 'baseline',
            justifyContent: 'space-between',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          <h2
            className="font-serif"
            style={{
              fontWeight: 330,
              fontSize: 'clamp(2.1rem, 4.4vw, 3.7rem)',
              lineHeight: 1.08,
              letterSpacing: '-.02em',
            }}
          >
            Datas e <em>obrigações</em>
          </h2>
          <span
            className="font-serif"
            style={{
              fontStyle: 'italic',
              fontSize: 'clamp(1.05rem, 1.8vw, 1.3rem)',
              color: 'var(--gold-bright)',
            }}
          >
            {OBRIGACOES_HEADING.month}
          </span>
        </div>

        <div
          data-reveal="140"
          style={{
            marginTop: 'clamp(36px, 5vh, 56px)',
            display: 'flex',
            // Gap e corpo encolhem junto com a tela: os três regimes cabem em uma
            // linha só a partir de ~360px. O wrap fica como rede de segurança —
            // quando disparava, a tab ativa sublinhava longe da régua da direita.
            gap: 'clamp(18px, 5vw, 36px)',
            borderBottom: '1px solid rgba(242,239,233,.15)',
            flexWrap: 'wrap',
            maxWidth: 640,
          }}
        >
          {REGIME_TABS.map((t) => {
            const active = t.id === tab;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                style={{
                  background: 'none',
                  border: 0,
                  borderBottom: `1px solid ${active ? 'var(--gold-bright)' : 'transparent'}`,
                  marginBottom: -1,
                  cursor: 'pointer',
                  padding: '12px 2px',
                  fontSize: 'clamp(10px, 2.7vw, 12px)',
                  fontWeight: 500,
                  letterSpacing: 'clamp(.1em, .4vw, .18em)',
                  textTransform: 'uppercase',
                  whiteSpace: 'nowrap',
                  color: active ? '#F2EFE9' : 'rgba(242,239,233,.45)',
                  transition: 'color .3s ease, border-color .3s ease',
                }}
              >
                {t.label}
              </button>
            );
          })}
        </div>

        <div style={{ maxWidth: 640 }}>
          {obrigacoesPorRegime(tab).map((o) => (
            <div
              key={`${o.dia}-${o.obrigacao}`}
              style={{
                display: 'grid',
                // A coluna do dia era fixa em 96px — num viewport de 390px sobrava
                // pouco para o nome da obrigação, que quebrava em duas linhas.
                gridTemplateColumns: 'minmax(clamp(62px, 17vw, 96px), auto) 1fr',
                columnGap: 'clamp(16px, 3vw, 34px)',
                padding: 'clamp(22px, 3.4vw, 27px) 0',
                borderBottom:
                  '1px solid color-mix(in srgb, var(--gold-bright) 17%, transparent)',
                alignItems: 'start',
              }}
            >
              <span
                className="font-serif"
                style={{
                  fontWeight: 310,
                  fontSize: 'clamp(2.5rem, 10vw, 4rem)',
                  lineHeight: 0.88,
                  letterSpacing: '-.02em',
                  color: 'var(--gold)',
                  fontVariantNumeric: 'tabular-nums',
                }}
              >
                {o.dia}
              </span>
              <span style={{ display: 'block', paddingTop: 4 }}>
                <span
                  className="font-serif"
                  style={{
                    display: 'block',
                    fontWeight: 360,
                    fontSize: 'clamp(1.15rem, 1.8vw, 1.4rem)',
                    letterSpacing: '-.01em',
                    color: '#F2EFE9',
                  }}
                >
                  {o.obrigacao}
                </span>
                <span
                  className="font-serif"
                  style={{
                    display: 'block',
                    marginTop: 5,
                    fontStyle: 'italic',
                    fontSize: 14.5,
                    color: 'rgba(242,239,233,.55)',
                  }}
                >
                  {o.competencia}
                </span>
                <span
                  style={{
                    display: 'flex',
                    // baseline (e não center) para o losango acompanhar a primeira
                    // linha quando o público quebra em duas — mesmo padrão das
                    // listas do artigo.
                    alignItems: 'baseline',
                    gap: 10,
                    marginTop: 13,
                  }}
                >
                  <Diamond
                    filled
                    color="var(--gold-bright)"
                    size={5}
                    style={{ position: 'relative', top: -1 }}
                  />
                  <span
                    style={{
                      fontSize: 10.5,
                      letterSpacing: '.2em',
                      textTransform: 'uppercase',
                      color: 'rgba(242,239,233,.5)',
                    }}
                  >
                    {o.publico}
                  </span>
                </span>
              </span>
            </div>
          ))}
        </div>

        <p
          data-reveal=""
          className="font-serif"
          style={{
            marginTop: 28,
            fontStyle: 'italic',
            fontSize: 15,
            color: 'rgba(242,239,233,.6)',
          }}
        >
          {OBRIGACOES_HEADING.footnote}
        </p>
      </div>
    </section>
  );
}
