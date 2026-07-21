/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        // Paleta dark luxury editorial — fonte da verdade: prototipo.html
        charcoal: {
          DEFAULT: '#1C1B1A',
          800: '#232120',
          700: '#262422',
          900: '#171615',
        },
        gold: {
          // Cor-mãe (decorativo): filetes, bordas, ícones grandes, números, scrollbar.
          DEFAULT: 'var(--gold)', // #9E6302
          // Caramelo: texto dourado pequeno (<~18px), acentos, aspas, categorias, tab ativa.
          bright: 'var(--gold-bright)', // #C99753
          // Numeral/apoio dourado em fundo creme (contraste sobre claro).
          ink: 'var(--gold-ink)',
          caramel: 'var(--caramel-ink)',
          // Legado: hover do .btn-gold (mantido até a fase de botões).
          light: '#C09355',
        },
        offwhite: '#F2EFE9',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        shell: '1360px',
      },
    },
  },
  plugins: [],
};
