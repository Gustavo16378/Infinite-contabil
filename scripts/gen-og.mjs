// Rasteriza scripts/og-image.svg -> public/og-image.jpg (1200x630).
// Requer `sharp` instalado (npm i -D sharp). Execução: `npm run gen:og`.
// O JPG gerado é versionado em /public — o build NÃO depende deste script.
// O SVG-fonte mora aqui, fora de /public, para não ser publicado junto com o site.
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(__dirname, '..', 'public');

let sharp;
try {
  ({ default: sharp } = await import('sharp'));
} catch {
  console.error('\n[gen-og] Pacote "sharp" não encontrado. Instale com:\n  npm i -D sharp\n');
  process.exit(1);
}

const svg = await readFile(resolve(__dirname, 'og-image.svg'));
const out = resolve(publicDir, 'og-image.jpg');

await sharp(svg, { density: 160 })
  .resize(1200, 630)
  .jpeg({ quality: 90, mozjpeg: true })
  .toFile(out);

console.log('[gen-og] og-image.jpg gerado em', out);
