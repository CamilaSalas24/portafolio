/**
 * Genera los PNG de favicon e imagen Open Graph a partir de los SVG.
 * Uso:  node scripts/generate-icons.mjs
 */
import sharp from 'sharp';

const jobs = [
  { src: 'public/favicon.svg', out: 'public/favicon-32.png', size: [32, 32] },
  { src: 'public/favicon.svg', out: 'public/apple-touch-icon.png', size: [180, 180] },
  { src: 'scripts/og-image.svg', out: 'public/og-image.png', size: [1200, 630] },
];

for (const { src, out, size } of jobs) {
  await sharp(src, { density: 300 }).resize(...size).png().toFile(out);
  console.log('✓', out);
}
