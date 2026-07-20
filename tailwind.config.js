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
          DEFAULT: '#AE8340',
          light: '#C09355',
        },
        offwhite: '#F2EFE9',
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['Archivo', 'system-ui', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'ui-monospace', 'monospace'],
      },
      maxWidth: {
        shell: '1360px',
      },
    },
  },
  plugins: [],
};
