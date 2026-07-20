import { SITE } from '../../data/site';

interface LogoProps {
  /** 'nav' (navbar/menu) ou 'footer' (levemente maior). */
  variant?: 'nav' | 'footer';
}

// Logo: dois losangos entrelaçados formando infinito —
// um preenchido dourado, um contornado off-white. SVG inline, parametrizável.
export function Logo({ variant = 'nav' }: LogoProps) {
  const isFooter = variant === 'footer';
  const width = isFooter ? 48 : 42;
  const height = isFooter ? 32 : 28;

  return (
    <span className="flex items-center gap-[14px]">
      <svg
        width={width}
        height={height}
        viewBox="0 0 42 28"
        fill="none"
        aria-hidden="true"
      >
        <polygon points="17,14 28,3 39,14 28,25" fill="#AE8340" />
        <polygon points="3,14 14,3 25,14 14,25" fill="none" stroke="#F2EFE9" strokeWidth="1.6" />
      </svg>
      <span className="flex flex-col" style={{ gap: isFooter ? 4 : 3 }}>
        <span
          className="font-semibold leading-none text-offwhite"
          style={{ fontSize: isFooter ? 15 : 13, letterSpacing: '0.24em' }}
        >
          {SITE.brand}
        </span>
        <span
          className="font-medium leading-none text-gold"
          style={{ fontSize: isFooter ? 9 : 8, letterSpacing: '0.46em' }}
        >
          {SITE.brandAccent}
        </span>
      </span>
    </span>
  );
}
