import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'site');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };

async function send(res, file, status = 200) {
  const data = await readFile(file);
  res.writeHead(status, { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' }); // local preview: never serve a stale copy
  res.end(data);
}

// mirrors netlify.toml: real files and folder indexes first, missing /assets/* is a 404, anything else is the app shell
http.createServer(async (req, res) => {
  const path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (req.method === 'POST') { res.writeHead(200); res.end('ok'); return; }
  const clean = path.replace(/\/+$/, '');
  for (const rel of [clean || '/index.html', clean + '/index.html']) {
    const file = normalize(join(root, rel));
    if (!file.startsWith(root)) { res.writeHead(403); res.end(); return; }
    try { return await send(res, file); } catch { /* try the next candidate */ }
  }
  try {
    if (path.startsWith('/assets/')) return await send(res, join(root, '404.html'), 404);
    await send(res, join(root, 'index.html'));
  } catch { res.writeHead(404); res.end('Not found'); }
}).listen(4173);
