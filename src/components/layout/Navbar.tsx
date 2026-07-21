import { useState } from 'react';
import type { CSSProperties } from 'react';
import { Logo } from '../ui/Logo';
import { MobileMenu } from './MobileMenu';
import { useScrollDirection } from '../../hooks/useScrollDirection';
import { useAnchorNav } from '../../lib/anchorHref';
import { NAV_LINKS } from '../../data/site';
import { WHATSAPP_URL } from '../../data/contato';

// Navbar fixa: transparente no topo; ao rolar ganha charcoal translúcido +
// backdrop-blur e borda dourada sutil. Esconde no scroll down (translateY(-100%))
// e reaparece imediatamente no scroll up, em qualquer ponto (useScrollDirection).
// Transições restritas a transform/background/backdrop/border (nunca `all`).
// z-index acima do painel do menu para o hambúrguer-X ficar visível quando aberto.
const desktopLinks = NAV_LINKS.filter((link) => link.desktop);

const barBase: CSSProperties = {
  width: 22,
  height: 1.5,
  transformOrigin: 'center',
  transition: 'transform .3s cubic-bezier(.22,.61,.36,1)',
};

export function Navbar() {
  const { direction, y } = useScrollDirection();
  const { anchorProps, homeProps } = useAnchorNav();
  const [menuOpen, setMenuOpen] = useState(false);

  const scrolled = y > 24;
  const hidden = !menuOpen && direction === 'down' && y > 110;

  const navStyle: CSSProperties = menuOpen
    ? {
        zIndex: 10000,
        transform: 'translateY(0)',
        backgroundColor: 'rgba(28,27,26,0)',
        backdropFilter: 'blur(0px)',
        WebkitBackdropFilter: 'blur(0px)',
        borderBottomColor: 'rgba(158,99,2,0)',
      }
    : {
        zIndex: 10000,
        transform: hidden ? 'translateY(-100%)' : 'translateY(0)',
        backgroundColor: scrolled ? 'rgba(28,27,26,0.82)' : 'rgba(28,27,26,0)',
        backdropFilter: scrolled ? 'blur(14px)' : 'blur(0px)',
        WebkitBackdropFilter: scrolled ? 'blur(14px)' : 'blur(0px)',
        borderBottomColor: scrolled ? 'rgba(158,99,2,0.25)' : 'rgba(158,99,2,0)',
      };

  return (
    <>
      <nav
        data-screen-label="Navbar"
        className="fixed inset-x-0 top-0 border-b transition-[transform,background-color,backdrop-filter,border-color] duration-[450ms] ease-[cubic-bezier(.22,.61,.36,1)]"
        style={navStyle}
      >
        <div
          className="mx-auto flex items-center justify-between"
          style={{ maxWidth: 1360, padding: '0 clamp(20px, 4vw, 48px)', height: 78, gap: 24 }}
        >
          <a {...homeProps()} aria-label="Infinite Contábil — início">
            <Logo variant="nav" />
          </a>

          <div data-desktop-nav="" className="flex items-center" style={{ gap: 32 }}>
            {desktopLinks.map((link) => (
              <a
                key={link.href}
                {...anchorProps(link.href)}
                className="nav-link"
                style={{ fontSize: 11.5, fontWeight: 500, letterSpacing: '0.14em', textTransform: 'uppercase' }}
              >
                {link.label}
              </a>
            ))}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noreferrer"
              className="nav-cta"
              style={{ fontSize: 11.5, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', padding: '11px 22px', borderRadius: 2 }}
            >
              WhatsApp
            </a>
          </div>

          {/* Hambúrguer → X animado. Área de toque de 44px; abre e fecha o menu. */}
          <button
            data-mobile-nav=""
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="flex-col items-center justify-center"
            style={{ display: 'none', position: 'relative', width: 44, height: 44, gap: 7, background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <span
              style={{ ...barBase, background: '#F2EFE9', transform: menuOpen ? 'translateY(4.25px) rotate(45deg)' : 'none' }}
            />
            <span
              style={{ ...barBase, background: '#9E6302', transform: menuOpen ? 'translateY(-4.25px) rotate(-45deg)' : 'none' }}
            />
          </button>
        </div>
      </nav>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
