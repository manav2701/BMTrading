/* The client's own campaign frames (bigmantrade.com/assets/campaign), cut to the widths the
   page asks for. Run: node tools/build-photos.mjs <folder of the source .webp files> */
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
import { join, basename, extname, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const src = process.argv[2] || join(HERE, '..', '..', '_bmt');
const out = join(HERE, '..', 'public', 'assets', 'img');
mkdirSync(out, { recursive: true });
const WIDTHS = [640, 1024, 1600];
const rows = [];
for (const file of readdirSync(src).filter((f) => extname(f) === '.webp')) {
  const name = 'bmt-' + basename(file, '.webp');
  const meta = await sharp(join(src, file)).metadata();
  for (const w of WIDTHS) {
    if (w > meta.width) continue;
    await sharp(join(src, file)).resize({ width: w }).webp({ quality: 74, effort: 6 })
      .toFile(join(out, `${name}-${w}.webp`));
  }
  rows.push(`${name} ${meta.width}x${meta.height}`);
}
console.log('wrote', rows.join(', '));
