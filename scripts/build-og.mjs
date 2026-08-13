// Convert public/images/og-default.svg → og-default.png at build time.
// PNG is more universally supported by social previewers (LinkedIn,
// Facebook) than SVG, but maintaining the SVG source means edits stay
// vector-clean.

import sharp from 'sharp';
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const src = join(root, 'public/images/og-default.svg');
const out = join(root, 'public/images/og-default.png');

const svg = readFileSync(src);

await sharp(svg, { density: 300 })
  .resize(1200, 630)
  .png({ quality: 92, compressionLevel: 9 })
  .toFile(out);

console.log(`[og] Generated ${out}`);
