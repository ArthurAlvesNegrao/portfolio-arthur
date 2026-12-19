/**
 * Regenerates raster icons and the Open Graph image from SVG sources
 * (spec Chapter 8: favicon 16/32/180/512 + share image). Run with
 * `npm run icons` after changing the monogram; outputs are committed.
 */
import sharp from 'sharp';
import { readFile, writeFile } from 'node:fs/promises';

const icon = await readFile(new URL('../app/icon.svg', import.meta.url));
for (const [size, out] of [
  [180, '../app/apple-icon.png'],
  [192, '../public/icons/icon-192.png'],
  [512, '../public/icons/icon-512.png'],
  [32, '../public/icons/icon-32.png'],
  [16, '../public/icons/icon-16.png'],
]) {
  await writeFile(
    new URL(out, import.meta.url),
    await sharp(icon, { density: 600 }).resize(size, size).png().toBuffer(),
  );
}

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <defs>
    <pattern id="g" width="48" height="48" patternUnits="userSpaceOnUse"><path d="M48 0H0V48" fill="none" stroke="#ffffff" stroke-opacity="0.06"/></pattern>
    <radialGradient id="v" cx="0.3" cy="0.4" r="0.9"><stop offset="0" stop-color="#1a1a1a"/><stop offset="1" stop-color="#050505"/></radialGradient>
  </defs>
  <rect width="1200" height="630" fill="url(#v)"/>
  <rect width="1200" height="630" fill="url(#g)"/>
  <g stroke="#ffffff" stroke-opacity="0.35" fill="none" stroke-width="2">
    <path d="M820 110 H980 L1020 150 H1140"/><path d="M820 520 H940 L980 480 H1140"/><circle cx="1150" cy="150" r="7"/><circle cx="1150" cy="480" r="7"/>
  </g>
  <rect x="90" y="90" width="84" height="84" rx="18" fill="none" stroke="#ffffff" stroke-width="3"/>
  <text x="132" y="145" text-anchor="middle" font-family="Inter, Helvetica, Arial, sans-serif" font-size="34" font-weight="800" fill="#fff">AN</text>
  <text x="90" y="330" font-family="Inter, Helvetica, Arial, sans-serif" font-size="78" font-weight="800" fill="#fff" letter-spacing="-2">Arthur Alves Negrão</text>
  <text x="90" y="395" font-family="Inter, Helvetica, Arial, sans-serif" font-size="34" font-weight="600" fill="#f2f2f2">Electrical Engineering Student</text>
  <text x="90" y="455" font-family="DejaVu Sans Mono, monospace" font-size="24" fill="#8a8a8a">Automation · Embedded Systems · Industrial Quality</text>
</svg>`;
await writeFile(
  new URL('../app/opengraph-image.png', import.meta.url),
  await sharp(Buffer.from(og)).png().toBuffer(),
);
await writeFile(
  new URL('../app/twitter-image.png', import.meta.url),
  await sharp(Buffer.from(og)).png().toBuffer(),
);
console.log('icons + og image generated');
