import { useCallback } from 'react';
import type { MouseEvent } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export interface AnchorProps {
  href: string;
  onClick?: (e: MouseEvent<HTMLAnchorElement>) => void;
}

// Links de âncora route-aware. Na HOME, mantém o salto instantâneo nativo do kit
// (href bare `#secao`, sem onClick — nada muda). FORA da home (ex.: página de
// artigo), navega para `/#secao` via router e deixa o efeito de hash da Home
// rolar após a montagem — o React Router não faz scroll até âncora sozinho.
export function useAnchorNav() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const isHome = pathname === '/';

  const anchorProps = useCallback(
    (hash: string): AnchorProps => {
      if (isHome) return { href: hash };
      return {
        href: `/${hash}`,
        onClick: (e) => {
          e.preventDefault();
          navigate(`/${hash}`);
        },
      };
    },
    [isHome, navigate],
  );

  const homeProps = useCallback((): AnchorProps => {
    if (isHome) return { href: '#inicio' };
    return {
      href: '/',
      onClick: (e) => {
        e.preventDefault();
        navigate('/');
      },
    };
  }, [isHome, navigate]);

  return { isHome, navigate, anchorProps, homeProps };
}
