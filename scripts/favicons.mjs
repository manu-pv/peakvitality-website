// Erzeugt Favicon und Apple-Touch-Icon aus dem P-Logo.
// Standard laut CI: weißes P auf schwarzem Grund.
// Aufruf: node scripts/favicons.mjs
import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';

const src = await readFile(new URL('../src/assets/logo/peak-vitality-p.svg', import.meta.url), 'utf8');
const viewBox = src.match(/viewBox="([^"]+)"/)[1].split(/\s+/).map(Number);
const pathData = [...src.matchAll(/\sd="([^"]+)"/g)].map((m) => m[1]);
const [x, y, w, h] = viewBox;

// Quadrat mit Innenabstand, P mittig
const size = Math.max(w, h) / 0.7;
const ox = x - (size - w) / 2;
const oy = y - (size - h) / 2;

const icon = (radius) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${ox} ${oy} ${size} ${size}">` +
  `<rect x="${ox}" y="${oy}" width="${size}" height="${size}" rx="${size * radius}" fill="#000"/>` +
  pathData.map((d) => `<path fill="#fff" d="${d}"/>`).join('') +
  `</svg>`;

await writeFile(new URL('../public/favicon.svg', import.meta.url), icon(0.18));
// Apple rundet selbst ab, daher ohne Radius
await sharp(Buffer.from(icon(0))).resize(180, 180).png().toFile('public/apple-touch-icon.png');
await sharp(Buffer.from(icon(0.18))).resize(32, 32).png().toFile('public/favicon-32.png');
console.log('Favicons erzeugt.');
