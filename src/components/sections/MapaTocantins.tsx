import { usePrefersReducedMotion } from '../../hooks/usePrefersReducedMotion';

// Mapa do Tocantins com as cidades atendidas (SVG inline, fiel ao protótipo).
// Palmas ganha losango sólido + pulso (tPulse); as demais recebem linha
// tracejada animada (dashmove) partindo da capital. Path e coordenadas são
// intocáveis — só as cores foram tokenizadas.
//
// Iluminação: a luz nasce DENTRO do estado (halo recortado pelo próprio path,
// ancorado em Palmas) — nunca de um retângulo por cima da seção, que revelava
// as bordas do viewBox como uma caixa clara sobre o fundo charcoal.

const ORIGIN = { x: 191.0, y: 403.0 };

interface City {
  name: string;
  /** Ponto no mapa (círculo + destino da linha). */
  cx: number;
  cy: number;
  /** Âncora do rótulo. */
  tx: number;
  ty: number;
  anchor: 'start' | 'end';
  /** Duração da animação dashmove. */
  dur: string;
}

const CITIES: City[] = [
  { name: 'ARAGUAÍNA', cx: 201.3, cy: 160.4, tx: 213.3, ty: 164.4, anchor: 'start', dur: '6s' },
  { name: 'GUARAÍ', cx: 177.0, cy: 290.8, tx: 165.0, ty: 294.8, anchor: 'end', dur: '7s' },
  { name: 'PARAÍSO DO TOCANTINS', cx: 147.6, cy: 397.1, tx: 135.6, ty: 401.1, anchor: 'end', dur: '5s' },
  { name: 'PORTO NACIONAL', cx: 184.4, cy: 439.4, tx: 172.4, ty: 443.4, anchor: 'end', dur: '5.5s' },
  { name: 'GURUPI', cx: 132.7, cy: 520.4, tx: 120.7, ty: 524.4, anchor: 'end', dur: '8s' },
];

const STATE_PATH =
  'M254.8,143.7 L266.9,87.1 L262.7,76.4 L262.6,55.3 L257.7,44.6 L258.5,31.5 L253.3,24.0 L237.8,16.8 L231.2,17.3 L223.2,5.8 L205.4,7.6 L188.6,0.0 L175.5,2.2 L169.4,13.3 L163.6,10.9 L157.6,14.3 L170.2,20.2 L187.0,17.9 L191.5,26.0 L206.8,37.0 L203.5,43.1 L193.9,47.3 L199.3,60.4 L191.0,66.3 L193.9,74.7 L182.9,80.9 L187.1,96.1 L177.0,94.3 L166.2,106.3 L163.4,119.7 L152.9,125.6 L136.7,128.2 L121.6,139.4 L123.5,163.9 L107.7,188.4 L111.6,198.3 L126.2,208.9 L124.2,229.5 L116.3,253.5 L108.3,260.7 L105.7,270.6 L91.2,291.2 L79.1,296.5 L66.4,317.4 L55.9,326.9 L50.3,351.1 L34.9,386.1 L27.8,393.9 L25.7,411.4 L11.0,435.6 L13.6,442.9 L9.5,449.8 L10.5,467.9 L0.0,499.1 L0.3,505.8 L6.7,509.6 L1.6,521.2 L8.2,532.7 L4.4,557.8 L7.8,559.6 L9.8,575.9 L2.8,590.3 L7.6,593.5 L9.5,606.9 L12.7,605.3 L11.2,607.3 L18.3,610.2 L20.9,598.4 L29.8,585.3 L34.6,580.9 L42.5,577.2 L42.1,576.4 L44.1,576.2 L45.2,574.1 L47.6,573.3 L41.5,580.9 L43.5,586.6 L35.1,595.8 L34.5,606.7 L65.1,618.1 L109.0,642.8 L110.2,628.7 L119.3,612.0 L128.8,604.6 L132.8,608.9 L131.2,612.5 L140.1,617.8 L149.5,605.7 L159.1,615.0 L160.6,621.3 L169.9,625.9 L171.2,646.4 L176.6,632.2 L180.2,632.8 L182.8,643.7 L206.1,633.3 L204.0,645.0 L211.2,643.8 L212.5,639.9 L220.2,646.1 L231.5,645.9 L242.9,658.3 L247.3,651.0 L243.8,634.4 L247.9,629.4 L252.3,631.1 L252.6,636.0 L261.9,638.9 L262.5,644.1 L266.7,639.5 L274.5,642.2 L279.0,636.6 L284.5,637.9 L298.5,631.6 L316.6,618.8 L340.1,618.9 L343.0,607.1 L347.1,610.4 L346.7,620.2 L360.4,617.8 L367.2,614.7 L350.8,617.7 L354.4,606.6 L351.5,605.0 L354.9,598.7 L352.0,597.1 L354.9,594.7 L352.6,587.6 L360.4,581.9 L354.6,582.6 L353.1,575.0 L349.1,577.7 L353.1,571.8 L346.8,569.5 L345.6,546.2 L338.2,545.3 L361.9,534.5 L347.0,533.1 L350.1,523.9 L346.2,521.9 L351.7,517.0 L345.6,512.3 L369.7,512.1 L350.4,503.3 L341.3,503.9 L334.6,499.3 L330.4,489.7 L349.1,457.7 L354.9,457.4 L355.5,447.7 L359.8,446.5 L364.3,433.7 L390.3,419.6 L392.2,408.9 L397.8,408.0 L400.0,403.8 L399.8,397.5 L397.5,396.1 L397.3,401.4 L392.5,404.5 L384.3,404.2 L383.2,412.7 L374.4,406.0 L373.9,397.3 L363.2,400.2 L359.4,396.7 L347.0,396.6 L339.9,386.9 L336.9,369.5 L324.8,361.9 L329.2,350.5 L333.4,348.4 L331.6,342.3 L325.4,340.2 L323.3,335.0 L315.6,336.4 L309.0,327.1 L310.9,319.7 L302.2,314.1 L303.0,309.2 L291.4,309.0 L299.2,297.1 L297.4,294.3 L303.7,291.9 L303.4,274.8 L308.8,262.3 L314.5,253.8 L335.0,247.7 L339.2,230.4 L336.4,222.5 L328.2,216.4 L293.2,228.8 L276.2,204.3 L272.0,203.3 L271.8,197.8 L268.5,194.2 L266.5,197.2 L263.2,187.4 L259.2,187.6 L256.9,180.1 L249.9,180.2 L258.5,174.2 L257.2,168.6 L249.9,166.2 L245.7,169.5 L238.3,162.5 L237.7,158.2 L245.7,156.7 L254.8,143.7 Z';

export function MapaTocantins() {
  const reduced = usePrefersReducedMotion();
  const playState = reduced ? 'paused' : 'var(--anim-play)';

  return (
    <svg
      viewBox="-56 -16 496 692"
      role="img"
      aria-label="Mapa do Tocantins com as cidades atendidas pela Infinite Contábil"
      style={{ width: 'min(470px, 100%)', height: 'auto', display: 'block' }}
    >
      <defs>
        {/* Corpo do estado: quente e levemente mais claro que o charcoal da
            seção, para o contorno ter de onde se destacar. */}
        <linearGradient id="toFill" x1="0" y1="0" x2="0.35" y2="1">
          <stop offset="0%" stopColor="#302B24" />
          <stop offset="100%" stopColor="#211F1C" />
        </linearGradient>

        {/* Halo âmbar curto, com centro em Palmas. */}
        <radialGradient id="toHalo">
          <stop offset="0%" stopColor="#C99753" stopOpacity="0.3" />
          <stop offset="55%" stopColor="#C99753" stopOpacity="0.09" />
          <stop offset="100%" stopColor="#C99753" stopOpacity="0" />
        </radialGradient>

        {/* Recorta o halo pelo contorno do estado — a luz não vaza para fora. */}
        <clipPath id="toClip">
          <path d={STATE_PATH} />
        </clipPath>
      </defs>

      <path
        d={STATE_PATH}
        fill="url(#toFill)"
        stroke="var(--gold-bright)"
        strokeWidth="1.2"
        strokeOpacity="0.55"
      />

      <g clipPath="url(#toClip)">
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="250" fill="url(#toHalo)" />
      </g>

      {CITIES.map((city) => (
        <line
          key={`line-${city.name}`}
          x1={ORIGIN.x}
          y1={ORIGIN.y}
          x2={city.cx}
          y2={city.cy}
          stroke="var(--gold-bright)"
          strokeWidth="0.8"
          opacity="0.32"
          strokeDasharray="4 3"
          style={{ animation: `dashmove ${city.dur} linear infinite`, animationPlayState: playState }}
        />
      ))}

      {/* Palmas — losango pulsante + losango sólido */}
      <g transform="rotate(45 191.0 403.0)">
        <rect
          x="175.0"
          y="387.0"
          width="32"
          height="32"
          fill="none"
          stroke="var(--gold-bright)"
          strokeWidth="1"
          opacity="0.4"
          style={{
            transformBox: 'fill-box',
            transformOrigin: 'center',
            animation: 'tPulse 2.5s ease-out infinite',
            animationPlayState: playState,
          }}
        />
      </g>
      <g transform="rotate(45 191.0 403.0)">
        <rect x="183.0" y="395.0" width="16" height="16" fill="var(--gold-bright)" />
      </g>

      {CITIES.map((city) => (
        <circle
          key={`dot-${city.name}`}
          cx={city.cx}
          cy={city.cy}
          r="3.8"
          fill="var(--gold-bright)"
          opacity="0.9"
        />
      ))}

      <text
        x="215.0"
        y="408.0"
        fill="var(--gold-bright)"
        fontSize="15"
        fontWeight="600"
        letterSpacing="2"
        fontFamily="Archivo, Helvetica, sans-serif"
      >
        PALMAS
      </text>

      {CITIES.map((city) => (
        <text
          key={`label-${city.name}`}
          x={city.tx}
          y={city.ty}
          fill="#F2EFE9"
          opacity="0.72"
          fontSize="11.5"
          letterSpacing="2"
          textAnchor={city.anchor}
          fontFamily="Archivo, Helvetica, sans-serif"
        >
          {city.name}
        </text>
      ))}
    </svg>
  );
}
