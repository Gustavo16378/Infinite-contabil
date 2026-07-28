import { useEffect } from 'react';
import type { ReactNode } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Diamond } from '../components/ui/Diamond';
import { GoldButton } from '../components/ui/GoldButton';
import { useAnchorNav } from '../lib/anchorHref';
import { useReveal } from '../hooks/useReveal';
import { useDocumentMeta } from '../hooks/useDocumentMeta';
import { getArtigo, artigosRelacionados } from '../data/artigos';
import type { Bloco } from '../data/types';
import { waLink } from '../data/contato';

const SITE_URL = 'https://infinite-contabil.pages.dev';

// Quebra **negrito** inline em <strong>; strings soltas dispensam key, só os
// elementos recebem uma.
function renderInline(texto: string): ReactNode[] {
  return texto.split('**').map((parte, i) =>
    i % 2 === 1 ? (
      <strong key={i} style={{ fontWeight: 600 }}>
        {parte}
      </strong>
    ) : (
      parte
    ),
  );
}

// Título com a palavra de ênfase em itálico serifado (<em>), preservando o texto
// ao redor. Sem ênfase (ou sem match), devolve o título puro.
function renderTitulo(titulo: string, enfase?: string): ReactNode {
  if (!enfase) return titulo;
  const at = titulo.indexOf(enfase);
  if (at === -1) return titulo;
  return (
    <>
      {titulo.slice(0, at)}
      <em>{enfase}</em>
      {titulo.slice(at + enfase.length)}
    </>
  );
}

const CREME_TXT = 'rgba(28,27,26,.82)';

function BlocoRenderer({ bloco }: { bloco: Bloco }) {
  switch (bloco.tipo) {
    case 'paragrafo': {
      if (bloco.nota) {
        return (
          <p
            style={{
              marginTop: 36,
              fontFamily: "'Fraunces',Georgia,serif",
              fontStyle: 'italic',
              fontSize: 15,
              color: 'rgba(28,27,26,.55)',
            }}
          >
            {renderInline(bloco.texto)}
          </p>
        );
      }
      if (bloco.capitular) {
        const inicial = bloco.texto.slice(0, 1);
        const resto = bloco.texto.slice(1);
        return (
          <p style={{ fontSize: 18.5, lineHeight: 1.75, color: CREME_TXT }}>
            <span
              style={{
                float: 'left',
                fontFamily: "'Fraunces',Georgia,serif",
                fontWeight: 340,
                fontSize: 76,
                lineHeight: 0.76,
                color: 'var(--gold)',
                padding: '8px 14px 0 0',
              }}
            >
              {inicial}
            </span>
            {renderInline(resto)}
          </p>
        );
      }
      return (
        <p style={{ marginTop: 20, fontSize: 18, lineHeight: 1.75, color: CREME_TXT }}>
          {renderInline(bloco.texto)}
        </p>
      );
    }

    case 'subtitulo':
      return (
        <h2
          style={{
            marginTop: 52,
            fontFamily: "'Fraunces',Georgia,serif",
            fontWeight: 360,
            fontSize: 'clamp(1.5rem, 3vw, 1.9rem)',
            letterSpacing: '-0.015em',
          }}
        >
          {bloco.texto}
        </h2>
      );

    case 'lista':
      return (
        <div style={{ marginTop: 26, display: 'flex', flexDirection: 'column', gap: 15 }}>
          {bloco.itens.map((item, i) => (
            <span key={i} style={{ display: 'flex', alignItems: 'baseline', gap: 14 }}>
              <Diamond
                filled
                color="var(--gold)"
                size={6}
                style={{ position: 'relative', top: -2 }}
              />
              <span style={{ fontSize: 17, lineHeight: 1.6, color: CREME_TXT }}>
                {renderInline(item)}
              </span>
            </span>
          ))}
        </div>
      );

    case 'citacao':
      return (
        <blockquote
          style={{ margin: '40px 0', padding: '4px 0 4px 26px', borderLeft: '1px solid var(--gold)' }}
        >
          <p
            style={{
              fontFamily: "'Fraunces',Georgia,serif",
              fontStyle: 'italic',
              fontWeight: 340,
              fontSize: 21,
              lineHeight: 1.55,
              color: 'rgba(28,27,26,.78)',
            }}
          >
            {'“'}
            {bloco.texto}
            {'”'}
          </p>
          {bloco.autor && (
            <span
              style={{
                display: 'block',
                marginTop: 14,
                fontSize: 11,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: 'var(--caramel-ink)',
              }}
            >
              {bloco.autor}
            </span>
          )}
        </blockquote>
      );

    case 'destaque':
      return (
        <aside
          style={{
            margin: '44px 0',
            background: '#FBF8F1',
            border: '1px solid color-mix(in srgb, var(--gold) 35%, transparent)',
            padding: '30px 34px',
          }}
        >
          <span
            style={{
              display: 'block',
              fontSize: 11,
              letterSpacing: '0.26em',
              textTransform: 'uppercase',
              color: 'var(--caramel-ink)',
            }}
          >
            {bloco.titulo}
          </span>
          <p style={{ marginTop: 14, fontSize: 16.5, lineHeight: 1.7, color: 'rgba(28,27,26,.8)' }}>
            {renderInline(bloco.texto)}
          </p>
        </aside>
      );

    default:
      return null;
  }
}

export function Artigo() {
  const { slug } = useParams();
  const { anchorProps } = useAnchorNav();
  const artigo = getArtigo(slug ?? '');

  useReveal();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useDocumentMeta({
    title: `${artigo?.titulo ?? ''} · Infinite Contábil`,
    description: artigo?.descricao ?? '',
    canonical: `${SITE_URL}/artigos/${artigo?.slug ?? ''}`,
    image: artigo?.imagem ?? '',
    type: 'article',
  });

  if (!artigo) return <Navigate to="/" replace />;

  const relacionados = artigosRelacionados(artigo.slug, 2);

  return (
    <>
      <Navbar />
      <main>
        {/* Topo escuro — radial âmbar */}
        <header
          style={{
            background:
              'radial-gradient(900px 560px at 88% 0%, rgba(201,151,83,.1), transparent 62%), #1C1B1A',
          }}
        >
          {/* Topo: a navbar fixa ocupa 78px — o padding só precisa vencer isso mais
              um respiro. O valor anterior (mín. 150px / 22vh) abria ~110px de vazio
              embaixo dela no mobile. */}
          <div
            style={{
              maxWidth: 820,
              margin: '0 auto',
              padding: 'clamp(112px, 14vh, 168px) clamp(20px, 6vw, 72px) clamp(56px, 8vh, 88px)',
            }}
          >
            <a
              data-reveal=""
              {...anchorProps('#artigos')}
              className="btn-ghost"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '11px 20px',
                borderRadius: 2,
                fontSize: 10.5,
                fontWeight: 600,
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              <span aria-hidden="true" style={{ fontSize: 14, lineHeight: 1 }}>
                ←
              </span>
              Voltar ao site
            </a>
            <div
              data-reveal="40"
              style={{ marginTop: 34, display: 'flex', alignItems: 'center', gap: 16 }}
            >
              <span style={{ width: 44, height: 1, background: 'var(--gold)' }} />
              <span
                style={{
                  fontSize: 11.5,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'var(--gold-bright)',
                }}
              >
                {artigo.categoria}
              </span>
            </div>
            <h1
              data-reveal="90"
              style={{
                marginTop: 26,
                fontFamily: "'Fraunces',Georgia,serif",
                fontWeight: 330,
                fontSize: 'clamp(2.3rem, 5.6vw, 4.2rem)',
                lineHeight: 1.06,
                letterSpacing: '-0.02em',
                maxWidth: '18ch',
              }}
            >
              {renderTitulo(artigo.titulo, artigo.tituloEnfase)}
            </h1>
            <p
              data-reveal="170"
              style={{
                marginTop: 26,
                fontSize: 11,
                letterSpacing: '0.24em',
                textTransform: 'uppercase',
                color: 'rgba(242,239,233,.5)',
              }}
            >
              {artigo.data} · {artigo.tempoLeitura} de leitura
            </p>
          </div>
        </header>

        {/* Corpo — coluna creme 680px */}
        <article style={{ background: '#F2EDE4', color: '#1C1B1A' }}>
          <div
            style={{
              maxWidth: 680,
              margin: '0 auto',
              padding: 'clamp(64px, 10vh, 110px) clamp(20px, 6vw, 40px)',
            }}
          >
            {artigo.blocos.map((bloco, i) => (
              <BlocoRenderer key={i} bloco={bloco} />
            ))}
          </div>
        </article>

        {/* Divisor creme → escuro */}
        <div
          aria-hidden="true"
          style={{ height: 110, background: 'linear-gradient(180deg, #F2EDE4, #1C1B1A)' }}
        />

        {/* Fecho — CTA escuro */}
        <section
          style={{
            background:
              'radial-gradient(760px 460px at 82% 10%, rgba(201,151,83,.1), transparent 60%), #1C1B1A',
            textAlign: 'center',
          }}
        >
          <div
            style={{
              maxWidth: 760,
              margin: '0 auto',
              padding: 'clamp(72px, 11vh, 130px) clamp(20px, 6vw, 72px) clamp(56px, 8vh, 90px)',
            }}
          >
            <div
              data-reveal=""
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16 }}
            >
              <span style={{ width: 36, height: 1, background: 'var(--gold)' }} />
              <span
                style={{
                  fontSize: 11.5,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'rgba(242,239,233,.65)',
                }}
              >
                Fale com quem faz
              </span>
              <span style={{ width: 36, height: 1, background: 'var(--gold)' }} />
            </div>
            <h2
              data-reveal="90"
              style={{
                marginTop: 26,
                fontFamily: "'Fraunces',Georgia,serif",
                fontWeight: 330,
                fontSize: 'clamp(1.9rem, 4.2vw, 3rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Dúvidas sobre o seu <em>enquadramento</em>?
            </h2>
            <p
              data-reveal="150"
              style={{
                marginTop: 20,
                fontSize: 15.5,
                lineHeight: 1.7,
                color: 'rgba(242,239,233,.65)',
                maxWidth: '44ch',
                marginLeft: 'auto',
                marginRight: 'auto',
              }}
            >
              Envie seu faturamento dos últimos meses e devolvemos uma leitura objetiva do momento
              certo de migrar.
            </p>
            <div data-reveal="210" style={{ marginTop: 38 }}>
              <GoldButton
                variant="caramelo"
                padding="19px 40px"
                href={waLink('Olá! Li o artigo e quero avaliar meu enquadramento.')}
              >
                Falar no WhatsApp
              </GoldButton>
            </div>
          </div>
        </section>

        {/* Continue lendo */}
        <section style={{ background: '#1C1B1A' }}>
          <div
            style={{
              maxWidth: 1080,
              margin: '0 auto',
              padding: 'clamp(48px, 7vh, 80px) clamp(20px, 6vw, 72px) clamp(84px, 12vh, 140px)',
            }}
          >
            <div
              data-reveal=""
              style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 38 }}
            >
              <span style={{ width: 44, height: 1, background: 'var(--gold)' }} />
              <span
                style={{
                  fontSize: 11.5,
                  letterSpacing: '0.3em',
                  textTransform: 'uppercase',
                  color: 'rgba(242,239,233,.6)',
                }}
              >
                Continue lendo
              </span>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: 'clamp(28px, 3vw, 44px)',
              }}
            >
              {relacionados.map((a, i) => (
                <Link
                  key={a.slug}
                  to={`/artigos/${a.slug}`}
                  data-reveal={i === 0 ? '' : '100'}
                  style={{ display: 'block', color: 'inherit' }}
                >
                  <div style={{ position: 'relative', overflow: 'hidden', aspectRatio: '3 / 2' }}>
                    <img
                      src={a.imagem}
                      alt={a.imagemAlt}
                      loading="lazy"
                      decoding="async"
                      style={{
                        width: '100%',
                        height: '100%',
                        objectFit: 'cover',
                        objectPosition: a.imagemPosition,
                        filter: 'sepia(.24) saturate(.92) brightness(.9) contrast(.98)',
                      }}
                    />
                    <div
                      aria-hidden="true"
                      style={{
                        position: 'absolute',
                        inset: 0,
                        background: 'rgba(28,27,26,.3)',
                        pointerEvents: 'none',
                      }}
                    />
                  </div>
                  <p
                    style={{
                      marginTop: 18,
                      fontSize: 11,
                      letterSpacing: '0.24em',
                      textTransform: 'uppercase',
                      color: 'var(--gold-bright)',
                    }}
                  >
                    {a.categoria}
                  </p>
                  <h4
                    style={{
                      marginTop: 10,
                      fontFamily: "'Fraunces',Georgia,serif",
                      fontWeight: 380,
                      fontSize: 22,
                      lineHeight: 1.25,
                      letterSpacing: '-0.01em',
                      maxWidth: '24ch',
                    }}
                  >
                    {a.titulo}
                  </h4>
                  <p
                    style={{
                      marginTop: 10,
                      fontSize: 11,
                      letterSpacing: '0.2em',
                      textTransform: 'uppercase',
                      color: 'rgba(242,239,233,.45)',
                    }}
                  >
                    {a.data}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
