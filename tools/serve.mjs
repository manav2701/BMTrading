/* Serves the static export in out/ the way a host would: gzip where it helps, the right
   media types, and /path/ resolved to its index.html. `node tools/serve.mjs [port]` */
import { createServer } from 'node:http';
import { createReadStream, statSync, readFileSync } from 'node:fs';
import { join, extname, normalize, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', 'out');
const PORT = Number(process.argv[2] || process.env.PORT || 3000);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.png': 'image/png', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8', '.mp4': 'video/mp4',
};
const SQUASH = new Set(['.html', '.css', '.js', '.json', '.svg', '.txt', '.xml']);

const resolve = (urlPath) => {
  const clean = normalize(decodeURIComponent(urlPath.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  for (const candidate of [clean, join(clean, 'index.html'), clean + '.html']) {
    const file = join(ROOT, candidate);
    if (!file.startsWith(ROOT)) continue;
    try { if (statSync(file).isFile()) return file; } catch {}
  }
  return null;
};

createServer((req, res) => {
  const file = resolve(req.url || '/');
  if (!file) {
    const notFound = resolve('/404.html');
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(notFound ? readFileSync(notFound) : 'Not found');
    return;
  }
  const ext = extname(file).toLowerCase();
  const type = TYPES[ext] || 'application/octet-stream';
  const cache = file.includes('_next/static') ? 'public, max-age=31536000, immutable' : 'public, max-age=0, must-revalidate';
  if (SQUASH.has(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    const body = gzipSync(readFileSync(file));
    res.writeHead(200, { 'content-type': type, 'content-encoding': 'gzip', 'content-length': body.length, 'cache-control': cache });
    res.end(body);
    return;
  }
  res.writeHead(200, { 'content-type': type, 'content-length': statSync(file).size, 'cache-control': cache });
  createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`BigMan Trading on http://localhost:${PORT}`));
