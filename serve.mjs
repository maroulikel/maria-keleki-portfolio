import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), 'site');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.webp': 'image/webp', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain' };

async function send(res, file, status = 200, range) {
  const data = await readFile(file);
  const head = { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store', 'Accept-Ranges': 'bytes' }; // local preview: never serve a stale copy
  // phones (iOS Safari especially) will not play a video unless the server answers byte-range requests
  const m = status === 200 && range && /^bytes=(\d*)-(\d*)$/.exec(range);
  if (m && (m[1] || m[2])) {
    const start = m[1] ? +m[1] : Math.max(0, data.length - +m[2]);
    const end = m[1] && m[2] ? Math.min(+m[2], data.length - 1) : data.length - 1;
    if (start > end || start >= data.length) { res.writeHead(416, { 'Content-Range': 'bytes */' + data.length }); res.end(); return; }
    res.writeHead(206, Object.assign(head, { 'Content-Range': 'bytes ' + start + '-' + end + '/' + data.length, 'Content-Length': end - start + 1 }));
    res.end(data.subarray(start, end + 1));
    return;
  }
  res.writeHead(status, head);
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
    try { return await send(res, file, 200, req.headers.range); } catch { /* try the next candidate */ }
  }
  try {
    if (path.startsWith('/assets/')) return await send(res, join(root, '404.html'), 404);
    await send(res, join(root, 'index.html'));
  } catch { res.writeHead(404); res.end('Not found'); }
}).listen(4173);
