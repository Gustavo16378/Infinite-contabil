import { Logo } from '../ui/Logo';
import { InfinityMark } from '../ui/InfinityMark';
import { useAnchorNav } from '../../lib/anchorHref';
import { NAV_LINKS, SITE } from '../../data/site';
import { WHATSAPP_URL, INSTAGRAM_URL, INSTAGRAM_HANDLE } from '../../data/contato';

// Navegação do rodapé: todas as âncoras de conteúdo (exceto o CTA de contato,
// que ganha coluna própria).
const FOOTER_NAV = NAV_LINKS.filter((link) => link.href !== '#contato');

const columnLabel: React.CSSProperties = {
  margin: '0 0 6px',
  fontSize: 10,
  fontWeight: 500,
  letterSpacing: '0.28em',
  textTransform: 'uppercase',
  color: 'var(--gold-bright)',
};

export function Footer() {
  const { anchorProps, homeProps } = useAnchorNav();
  return (
    <footer
      data-screen-label="Footer"
      className="relative overflow-hidden"
      style={{ background: '#171615', borderTop: '1px solid rgba(158,99,2,.22)' }}
    >
      <InfinityMark
        strokeColor="rgba(158,99,2,.28)"
        style={{ bottom: '-52%', left: '50%', transform: 'translateX(-50%)', width: 'min(150%, 1700px)', opacity: 0.4, pointerEvents: 'none' }}
      />

      <div
        data-collapse=""
        className="relative mx-auto grid"
        style={{
          maxWidth: 1360,
          padding: 'clamp(64px, 8vw, 110px) clamp(20px, 4vw, 48px) 56px',
          gridTemplateColumns: '1.4fr 1fr 1fr',
          gap: 'clamp(36px, 5vw, 72px)',
        }}
      >
        <div>
          <a {...homeProps()} aria-label="Infinite Contábil — início" style={{ display: 'inline-flex' }}>
            <Logo variant="footer" />
          </a>
          <p style={{ margin: '20px 0 0', fontSize: 13, lineHeight: 1.7, color: 'rgba(242,239,233,.5)', maxWidth: '34ch' }}>
            Escritório de contabilidade em {SITE.location.replace(' — ', '–')}. {SITE.accountant}, contador
            responsável — {SITE.crc}.
          </p>
        </div>

        <div className="flex flex-col" style={{ gap: 14 }}>
          <p className="font-sans" style={columnLabel}>
            Navegação
          </p>
          {FOOTER_NAV.map((link) => (
            <a key={link.href} {...anchorProps(link.href)} className="footer-link" style={{ fontSize: 14 }}>
              {link.footerLabel ?? link.label}
            </a>
          ))}
        </div>

        <div className="flex flex-col" style={{ gap: 14 }}>
          <p className="font-sans" style={columnLabel}>
            Contato
          </p>
          <a href={WHATSAPP_URL} target="_blank" rel="noreferrer" className="footer-link" style={{ fontSize: 14 }}>
            WhatsApp direto
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noreferrer" className="footer-link" style={{ fontSize: 14 }}>
            Instagram · {INSTAGRAM_HANDLE}
          </a>
          <p style={{ margin: 0, fontSize: 14, color: 'rgba(242,239,233,.65)' }}>Palmas — Tocantins</p>
        </div>
      </div>

      <div className="relative mx-auto" style={{ maxWidth: 1360, padding: '0 clamp(20px, 4vw, 48px)' }}>
        <div
          className="flex flex-wrap items-center justify-between"
          style={{ borderTop: '1px solid rgba(242,239,233,.08)', padding: '22px 0 30px', gap: 16 }}
        >
          <p style={{ margin: 0, fontSize: 12, color: 'rgba(242,239,233,.4)' }}>
            © {SITE.copyrightYear} Infinite Contábil · {SITE.crc}
          </p>
          <a href={SITE.credit.url} target="_blank" rel="noreferrer" className="credit-link" style={{ fontSize: 12 }}>
            {SITE.credit.label}
          </a>
        </div>
      </div>
    </footer>
  );
}
