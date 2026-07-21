import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { GoldButton } from '../ui/GoldButton';
import { NAV_LINKS, SITE } from '../../data/site';
import { WHATSAPP_URL } from '../../data/contato';
import { scrollToAnchor } from '../../lib/scroll';
import { useAnchorNav } from '../../lib/anchorHref';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
}

const EXIT_MS = 460;

// Menu fullscreen mobile renderizado via portal direto no document.body.
// Overlay z-9998, painel z-9999 (a navbar fica em z-10000 com o hambúrguer-X
// por cima) — estilos inline conforme o kit obrigatório. Scroll lock iOS:
// position:fixed + top:-scrollY no body (nunca overflow:hidden).
export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const { isHome, navigate } = useAnchorNav();
  // Mantém o painel montado durante a animação de saída.
  const [active, setActive] = useState(open);

  useEffect(() => {
    if (open) {
      setActive(true);
      return;
    }
    const timer = window.setTimeout(() => setActive(false), EXIT_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  // Fecha no Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // Scroll lock: trava a página fixando o body na posição atual e restaura ao fechar.
  useEffect(() => {
    if (!open) return;
    const scrollY = window.scrollY;
    const { style } = document.body;
    style.position = 'fixed';
    style.top = `-${scrollY}px`;
    style.left = '0';
    style.right = '0';
    style.width = '100%';
    return () => {
      style.position = '';
      style.top = '';
      style.left = '';
      style.right = '';
      style.width = '';
      window.scrollTo(0, scrollY);
    };
  }, [open]);

  if (!active && !open) return null;

  const visibility = open || active ? 'visible' : 'hidden';

  const handleLink = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    onClose();
    if (isHome) {
      // Aguarda o scroll-lock ser liberado e então salta instantaneamente
      // (sem rolagem suave) para a seção.
      window.setTimeout(() => scrollToAnchor(href), 80);
    } else {
      // Fora da home: navega para /#secao; o efeito de hash da Home rola após montar.
      navigate(`/${href}`);
    }
  };

  return createPortal(
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        aria-hidden="true"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9998,
          background: 'rgba(20,19,18,.65)',
          opacity: open ? 1 : 0,
          visibility,
          pointerEvents: open ? 'auto' : 'none',
          transition: 'opacity .4s ease',
        }}
      />

      {/* Painel */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          background: '#1C1B1A',
          display: 'flex',
          flexDirection: 'column',
          opacity: open ? 1 : 0,
          visibility,
          pointerEvents: open ? 'auto' : 'none',
          transform: open ? 'translateY(0px)' : 'translateY(14px)',
          transition: 'opacity .4s ease, transform .45s cubic-bezier(.22,.61,.36,1)',
          overflowY: 'auto',
        }}
      >
        {/* Espaço sob a navbar (logo + hambúrguer-X ficam por cima, em z-10000). */}
        <div aria-hidden="true" style={{ height: 78, flexShrink: 0 }} />

        <nav className="flex flex-1 flex-col justify-center" style={{ padding: '20px clamp(24px, 6vw, 48px)' }}>
          {NAV_LINKS.map((link, index) => {
            const isLast = index === NAV_LINKS.length - 1;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLink(e, link.href)}
                className="flex items-baseline"
                style={{ gap: 18, padding: '20px 0', borderBottom: isLast ? 'none' : '1px solid rgba(158,99,2,.16)' }}
              >
                <span className="font-sans text-gold-bright" style={{ fontSize: 11 }}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-serif leading-none" style={{ fontWeight: 300, fontSize: 'clamp(28px, 7.4vw, 38px)' }}>
                  {link.label}
                </span>
              </a>
            );
          })}
        </nav>

        <div className="shrink-0" style={{ padding: '24px clamp(24px, 6vw, 48px) 40px' }}>
          <GoldButton href={WHATSAPP_URL} block padding="18px 24px">
            Falar com o contador
          </GoldButton>
          <p
            className="font-sans uppercase text-center"
            style={{ margin: '16px 0 0', fontSize: 10, letterSpacing: '.18em', color: 'rgba(242,239,233,.4)' }}
          >
            {SITE.location} · {SITE.crc}
          </p>
        </div>
      </div>
    </>,
    document.body,
  );
}
